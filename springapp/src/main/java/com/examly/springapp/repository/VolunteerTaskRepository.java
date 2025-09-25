package com.examly.springapp.repository;

import com.examly.springapp.model.VolunteerTask;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VolunteerTaskRepository extends JpaRepository<VolunteerTask, Long> {
    List<VolunteerTask> findByAssignedTo(String assignedTo);
    List<VolunteerTask> findByPostedBy(String postedBy);
}
