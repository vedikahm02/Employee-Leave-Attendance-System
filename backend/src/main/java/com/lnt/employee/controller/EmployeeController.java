package com.lnt.employee.controller;
import com.lnt.employee.entity.Employee;
import com.lnt.employee.repository.EmployeeRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/employees")
public class EmployeeController {
 private final EmployeeRepository repository;
 public EmployeeController(EmployeeRepository repository){this.repository=repository;}
 @GetMapping public List<Employee> getAll(){return repository.findAll();}
 @GetMapping("/{id}") public Employee getById(@PathVariable Long id){
  return repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Employee create(@Valid @RequestBody Employee item){
  item.setEmployeeId(null); return repository.save(item);
 }
 @PutMapping("/{id}") public Employee update(@PathVariable Long id,@Valid @RequestBody Employee item){
  if(!repository.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found");
  item.setEmployeeId(id);return repository.save(item);
 }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){
  Employee item=repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
  item.setStatus("INACTIVE"); repository.save(item);
 }
}
