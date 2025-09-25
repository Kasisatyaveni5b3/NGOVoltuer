package com.examly.springapp.controller;

import com.examly.springapp.model.VolunteerTask;
import com.examly.springapp.service.VolunteerTaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class VolunteerTaskController {

    @Autowired
    private VolunteerTaskService service;

    @PostMapping("/tasks")
    public VolunteerTask createTask(@RequestBody VolunteerTask task) {
        return service.createTask(task);
    }

    @GetMapping("/tasks")
    public List<VolunteerTask> getAllTasks() {
        return service.getAllTasks();
    }

    @PostMapping("/apply/{taskId}")
    public VolunteerTask applyToTask(@PathVariable Long taskId,
                                     @RequestParam String username) {
        return service.applyToTask(taskId, username);
    }

    @GetMapping("/contributions")
    public List<VolunteerTask> getContributions(@RequestParam String username) {
        return service.getContributionsByVolunteer(username);
    }
}
