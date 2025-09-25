package com.examly.springapp.service;

import com.examly.springapp.model.VolunteerTask;
import com.examly.springapp.repository.VolunteerTaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VolunteerTaskService {

    @Autowired
    private VolunteerTaskRepository repository;

    public VolunteerTask createTask(VolunteerTask task) {
        return repository.save(task);
    }

    public List<VolunteerTask> getAllTasks() {
        return repository.findAll();
    }

    public VolunteerTask applyToTask(Long taskId, String username) {
        VolunteerTask task = repository.findById(taskId).orElseThrow();
        task.setAssignedTo(username);
        task.setStatus("Applied");
        return repository.save(task);
    }

    public List<VolunteerTask> getContributionsByVolunteer(String username) {
        return repository.findByAssignedTo(username);
    }
}
