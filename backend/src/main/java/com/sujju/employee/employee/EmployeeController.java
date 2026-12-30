package com.sujju.employee.employee;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/employees")
public class EmployeeController {
 private final EmployeeRepository repository;
 public EmployeeController(EmployeeRepository repository){this.repository=repository;}
 @GetMapping public List<Employee> list(){return repository.findAll();}
 @GetMapping("/{id}") public Employee get(@PathVariable Long id){return repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Employee not found"));}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Employee create(@Valid @RequestBody EmployeeRequest r){
  if(repository.existsByEmailIgnoreCase(r.email()))throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already exists");
  return repository.save(new Employee(r.firstName(),r.lastName(),r.email(),r.department(),r.jobTitle()));
 }
 @PutMapping("/{id}") public Employee update(@PathVariable Long id,@Valid @RequestBody EmployeeRequest r){
  Employee e=get(id);e.setFirstName(r.firstName());e.setLastName(r.lastName());e.setEmail(r.email());e.setDepartment(r.department());e.setJobTitle(r.jobTitle());return repository.save(e);
 }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){if(!repository.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Employee not found");repository.deleteById(id);}
 public record EmployeeRequest(@NotBlank @Size(max=80) String firstName,@NotBlank @Size(max=80) String lastName,@NotBlank @Email @Size(max=180) String email,@Size(max=100) String department,@Size(max=100) String jobTitle){}
}
