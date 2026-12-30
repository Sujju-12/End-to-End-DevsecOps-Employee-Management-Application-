pipeline {
  agent any
  options { timestamps(); disableConcurrentBuilds(); buildDiscarder(logRotator(numToKeepStr:'20')); timeout(time:35,unit:'MINUTES') }
  parameters { booleanParam(name:'DEPLOY_TO_K8S',defaultValue:false,description:'Deploy to configured development Kubernetes cluster') }
  environment {
    DOCKERHUB_NAMESPACE='CHANGE_ME'
    BACKEND_IMAGE="${DOCKERHUB_NAMESPACE}/employee-api"
    FRONTEND_IMAGE="${DOCKERHUB_NAMESPACE}/employee-ui"
    TRIVY_SEVERITY='HIGH,CRITICAL'
    HELM_RELEASE='employee-management'
    HELM_NAMESPACE='employee-management'
  }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Backend Build and Tests') {
      steps { dir('backend') { sh 'mvn -B clean verify' } }
      post { always { junit allowEmptyResults:true,testResults:'backend/target/surefire-reports/*.xml' } }
    }
    stage('Frontend Build') { steps { dir('frontend') { sh 'npm install --package-lock-only && npm ci'; sh 'npm run build' } } }
    stage('SonarQube Analysis') {
      when { branch 'main' }
      steps { withSonarQubeEnv('sonarqube') { sh 'mvn -B -f backend/pom.xml sonar:sonar -Dsonar.projectKey=employee-management' } }
    }
    stage('SonarQube Quality Gate') {
      when { branch 'main' }
      steps { timeout(time:5,unit:'MINUTES') { waitForQualityGate abortPipeline:true } }
    }
    stage('Trivy Filesystem Scan') {
      steps {
        sh '''
          trivy fs --scanners vuln,secret,misconfig --no-progress --exit-code 1 \
            --severity "$TRIVY_SEVERITY" --ignore-unfixed .
        '''
      }
    }
    stage('Build Images') {
      when { branch 'main' }
      steps {
        script { env.IMAGE_TAG=sh(script:'git rev-parse --short=12 HEAD',returnStdout:true).trim() }
        sh 'docker build -t "$BACKEND_IMAGE:$IMAGE_TAG" backend && docker build -t "$FRONTEND_IMAGE:$IMAGE_TAG" frontend'
      }
    }
    stage('Trivy Image Scan') {
      when { branch 'main' }
      steps {
        sh 'trivy image --no-progress --exit-code 1 --severity "$TRIVY_SEVERITY" --ignore-unfixed "$BACKEND_IMAGE:$IMAGE_TAG"'
        sh 'trivy image --no-progress --exit-code 1 --severity "$TRIVY_SEVERITY" --ignore-unfixed "$FRONTEND_IMAGE:$IMAGE_TAG"'
      }
    }
    stage('Push Docker Hub') {
      when { branch 'main' }
      steps {
        withCredentials([usernamePassword(credentialsId:'dockerhub-creds',usernameVariable:'DH_USER',passwordVariable:'DH_TOKEN')]) {
          sh '''set +x
            echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin
            docker push "$BACKEND_IMAGE:$IMAGE_TAG"
            docker push "$FRONTEND_IMAGE:$IMAGE_TAG"
            docker logout'''
        }
      }
    }
    stage('Deploy to Kubernetes') {
      when { allOf { branch 'main'; expression { params.DEPLOY_TO_K8S } } }
      steps {
        withCredentials([file(credentialsId:'kubeconfig-dev',variable:'KUBECONFIG')]) {
          sh '''helm upgrade --install "$HELM_RELEASE" kubernetes/helm/employee-management \
            --namespace "$HELM_NAMESPACE" --create-namespace \
            --set backend.image.repository="$BACKEND_IMAGE" --set backend.image.tag="$IMAGE_TAG" \
            --set frontend.image.repository="$FRONTEND_IMAGE" --set frontend.image.tag="$IMAGE_TAG" \
            --wait --timeout 180s'''
        }
      }
    }
  }
  post { success { echo 'Pipeline completed successfully' }; failure { echo 'Pipeline failed; inspect the first failing stage' }; always { sh 'docker logout || true'; cleanWs() } }
}
