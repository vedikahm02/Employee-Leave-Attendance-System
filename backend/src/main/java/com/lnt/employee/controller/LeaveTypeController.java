package com.lnt.employee.controller;
import com.lnt.employee.entity.LeaveType;
import com.lnt.employee.repository.LeaveTypeRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/leave-types")
public class LeaveTypeController {
 private final LeaveTypeRepository repository;
 public LeaveTypeController(LeaveTypeRepository repository){this.repository=repository;}
 @GetMapping public List<LeaveType> getAll(){return repository.findAll();}
 @GetMapping("/{id}") public LeaveType getById(@PathVariable Long id){
  return repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public LeaveType create(@Valid @RequestBody LeaveType item){
  item.setLeaveTypeId(null); return repository.save(item);
 }
 @PutMapping("/{id}") public LeaveType update(@PathVariable Long id,@Valid @RequestBody LeaveType item){
  if(!repository.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found");
  item.setLeaveTypeId(id);return repository.save(item);
 }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){
  LeaveType item=repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
  repository.delete(item);
 }
}
