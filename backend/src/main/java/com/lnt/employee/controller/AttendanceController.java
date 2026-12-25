package com.lnt.employee.controller;
import com.lnt.employee.entity.Attendance;
import com.lnt.employee.repository.AttendanceRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/attendance")
public class AttendanceController {
 private final AttendanceRepository repository;
 public AttendanceController(AttendanceRepository repository){this.repository=repository;}
 @GetMapping public List<Attendance> getAll(){return repository.findAll();}
 @GetMapping("/{id}") public Attendance getById(@PathVariable Long id){
  return repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Attendance create(@Valid @RequestBody Attendance item){
  item.setAttendanceId(null); return repository.save(item);
 }
 @PutMapping("/{id}") public Attendance update(@PathVariable Long id,@Valid @RequestBody Attendance item){
  if(!repository.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found");
  item.setAttendanceId(id);return repository.save(item);
 }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){
  Attendance item=repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
  repository.delete(item);
 }
}
