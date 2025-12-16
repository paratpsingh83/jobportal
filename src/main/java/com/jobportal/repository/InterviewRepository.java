//package com.jobportal.repository;
//
//import com.jobportal.entity.Interview;
//import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.data.jpa.repository.Query;
//import org.springframework.data.repository.query.Param;
//import org.springframework.stereotype.Repository;
//
//import java.time.LocalDateTime;
//import java.util.List;
//
//@Repository
//public interface InterviewRepository extends JpaRepository<Interview, Long> {
//    List<Interview> findByApplicationApplicationId(Long applicationId);
//
//    List<Interview> findByStatus(Interview.InterviewStatus status);
//
//    @Query("SELECT i FROM Interview i WHERE i.application.consultant.userId = :consultantId")
//    List<Interview> findByConsultantId(@Param("consultantId") Long consultantId);
//
//    @Query("SELECT i FROM Interview i WHERE i.interviewDate BETWEEN :startDate AND :endDate")
//    List<Interview> findByInterviewDateRange(@Param("startDate") LocalDateTime startDate,
//                                             @Param("endDate") LocalDateTime endDate);
//
//    @Query("SELECT COUNT(i) FROM Interview i WHERE i.status = 'SCHEDULED' AND i.interviewDate >= CURRENT_TIMESTAMP")
//    Long countUpcomingInterviews();
//}

package com.jobportal.repository;

import com.jobportal.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {

    // Existing methods
    List<Interview> findByApplicationApplicationId(Long applicationId);
    List<Interview> findByStatus(Interview.InterviewStatus status);

    @Query("SELECT i FROM Interview i WHERE i.application.consultant.userId = :consultantId")
    List<Interview> findByConsultantId(@Param("consultantId") Long consultantId);

    @Query("SELECT i FROM Interview i WHERE i.interviewDate BETWEEN :startDate AND :endDate")
    List<Interview> findByInterviewDateRange(@Param("startDate") LocalDateTime startDate,
                                             @Param("endDate") LocalDateTime endDate);

    @Query("SELECT COUNT(i) FROM Interview i WHERE i.status = 'SCHEDULED' AND i.interviewDate >= CURRENT_TIMESTAMP")
    Long countUpcomingInterviews();

    // Added: Count interviews between dates
    @Query("SELECT COUNT(i) FROM Interview i WHERE i.interviewDate BETWEEN :startDate AND :endDate")
    Long countInterviewsBetween(@Param("startDate") LocalDateTime startDate,
                                @Param("endDate") LocalDateTime endDate);

    // Added: Count by status and date range
    @Query("SELECT COUNT(i) FROM Interview i WHERE i.status = :status AND i.interviewDate BETWEEN :startDate AND :endDate")
    Long countByStatusAndDateRange(@Param("status") Interview.InterviewStatus status,
                                   @Param("startDate") LocalDateTime startDate,
                                   @Param("endDate") LocalDateTime endDate);

    // Added: Get interview statistics by month
    @Query(value = """
        SELECT DATE_FORMAT(i.interview_date, '%Y-%m') as month, 
               COUNT(*) as interviewCount,
               SUM(CASE WHEN i.status = 'COMPLETED' THEN 1 ELSE 0 END) as completedCount
        FROM interviews i
        WHERE i.interview_date >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
        GROUP BY DATE_FORMAT(i.interview_date, '%Y-%m')
        ORDER BY month DESC
        """, nativeQuery = true)
    List<Object[]> getInterviewStatisticsByMonth();
}