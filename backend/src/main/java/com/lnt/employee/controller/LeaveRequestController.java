package com.lnt.employee.controller;
import com.lnt.employee.entity.LeaveRequest;
import com.lnt.employee.repository.LeaveRequestRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/leave-requests")
public class LeaveRequestController {
 private final LeaveRequestRepository repository;
 public LeaveRequestController(LeaveRequestRepository repository){this.repository=repository;}
 @GetMapping public List<LeaveRequest> getAll(){return repository.findAll();}
 @GetMapping("/{id}") public LeaveRequest getById(@PathVariable Long id){
  return repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public LeaveRequest create(@Valid @RequestBody LeaveRequest item){
  item.setLeaveRequestId(null); return repository.save(item);
 }
 @PutMapping("/{id}") public LeaveRequest update(@PathVariable Long id,@Valid @RequestBody LeaveRequest item){
  if(!repository.existsById(id))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found");
  item.setLeaveRequestId(id);return repository.save(item);
 }
 @PutMapping("/{id}/approve")
public LeaveRequest approve(@PathVariable Long id) {
    LeaveRequest item = repository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Leave request not found"));

    item.setStatus("APPROVED");
    return repository.save(item);
}

@PutMapping("/{id}/reject")
public LeaveRequest reject(@PathVariable Long id) {
    LeaveRequest item = repository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Leave request not found"));

    item.setStatus("REJECTED");
    return repository.save(item);
}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){
  LeaveRequest item=repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Not found"));
  item.setStatus("CANCELLED"); repository.save(item);
 }
}