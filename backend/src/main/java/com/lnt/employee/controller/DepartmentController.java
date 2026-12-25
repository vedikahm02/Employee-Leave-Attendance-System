package com.lnt.employee.controller;
import com.lnt.employee.entity.Department;
import com.lnt.employee.repository.DepartmentRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/departments")
public class DepartmentController {
 private final DepartmentRepository repository;
 public DepartmentController(DepartmentRepository repository){this.repository=repository;}
 @GetMapping public List<Department> getAll(){return repository.findAll();}
 @GetMapping("/{id}") public Department getById(@PathVariable Long id){
  return repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Department create(@Valid @RequestBody Department item){
  item.setDepartmentId(null); return repository.save(item);
 }
 @PutMapping("/{id}") public Department update(@PathVariable Long id,@Valid @RequestBody Department item){
  if(!repository.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found");
  item.setDepartmentId(id);return repository.save(item);
 }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){
  Department item=repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
  repository.delete(item);
 }
}
