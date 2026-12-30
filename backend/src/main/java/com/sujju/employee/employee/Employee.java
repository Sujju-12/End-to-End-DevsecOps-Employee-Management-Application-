package com.sujju.employee.employee;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;
@Entity @Table(name="employees")
public class Employee {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank @Size(max=80) @Column(name="first_name",nullable=false,length=80) private String firstName;
 @NotBlank @Size(max=80) @Column(name="last_name",nullable=false,length=80) private String lastName;
 @NotBlank @Email @Size(max=180) @Column(nullable=false,unique=true,length=180) private String email;
 @Size(max=100) private String department;
 @Size(max=100) @Column(name="job_title") private String jobTitle;
 @Column(name="created_at",nullable=false,updatable=false) private Instant createdAt=Instant.now();
 protected Employee() {}
 public Employee(String firstName,String lastName,String email,String department,String jobTitle){this.firstName=firstName;this.lastName=lastName;this.email=email;this.department=department;this.jobTitle=jobTitle;}
 @PrePersist void onCreate(){if(createdAt==null)createdAt=Instant.now();}
 public Long getId(){return id;} public String getFirstName(){return firstName;} public String getLastName(){return lastName;}
 public String getEmail(){return email;} public String getDepartment(){return department;} public String getJobTitle(){return jobTitle;} public Instant getCreatedAt(){return createdAt;}
 public void setFirstName(String v){firstName=v;} public void setLastName(String v){lastName=v;} public void setEmail(String v){email=v;} public void setDepartment(String v){department=v;} public void setJobTitle(String v){jobTitle=v;}
}
