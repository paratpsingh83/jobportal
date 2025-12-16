//package com.jobportal.repository;
//
//import com.jobportal.entity.Payment;
//import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.data.jpa.repository.Query;
//import org.springframework.data.repository.query.Param;
//import org.springframework.stereotype.Repository;
//
//import java.time.LocalDate;
//import java.util.List;
//
//@Repository
//public interface PaymentRepository extends JpaRepository<Payment, Long> {
//    List<Payment> findByInvoiceInvoiceId(Long invoiceId);
//
//    @Query("SELECT p FROM Payment p WHERE p.processedBy.userId = :userId")
//    List<Payment> findByProcessedBy(@Param("userId") Long userId);
//
//    @Query("SELECT p FROM Payment p WHERE p.paymentDate BETWEEN :startDate AND :endDate")
//    List<Payment> findByPaymentDateRange(@Param("startDate") LocalDate startDate,
//                                         @Param("endDate") LocalDate endDate);
//    @Query("SELECT COUNT(p) FROM Placement p WHERE p.endDate > CURRENT_DATE OR p.endDate IS NULL")
//    long countActivePlacements();
//
//
//
//    @Query("SELECT SUM(p.amountPaid) FROM Payment p WHERE p.paymentDate BETWEEN :startDate AND :endDate")
//    Double sumPaymentsBetween(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);
//
//
//
//    @Query("SELECT SUM(p.amountPaid) FROM Payment p WHERE p.paymentDate >= :startDate")
//    Double sumPaymentsSince(@Param("startDate") LocalDate startDate);
//
//    // Add other payment methods if needed
//    @Query("SELECT COUNT(p.status) FROM Payment p WHERE p.status = 'PENDING'")
//    Long countPendingPayments();
//
//}
//
//

package com.jobportal.repository;

import com.jobportal.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Existing methods
    List<Payment> findByInvoiceInvoiceId(Long invoiceId);

    @Query("SELECT p FROM Payment p WHERE p.processedBy.userId = :userId")
    List<Payment> findByProcessedBy(@Param("userId") Long userId);

    @Query("SELECT p FROM Payment p WHERE p.paymentDate BETWEEN :startDate AND :endDate")
    List<Payment> findByPaymentDateRange(@Param("startDate") LocalDate startDate,
                                         @Param("endDate") LocalDate endDate);

    // Fixed: This query was incorrectly placed here (belongs in PlacementRepository)
    // @Query("SELECT COUNT(p) FROM Placement p WHERE p.endDate > CURRENT_DATE OR p.endDate IS NULL")
    // long countActivePlacements();

    @Query("SELECT SUM(p.amountPaid) FROM Payment p WHERE p.paymentDate BETWEEN :startDate AND :endDate")
    Double sumPaymentsBetween(@Param("startDate") LocalDate startDate,
                              @Param("endDate") LocalDate endDate);

    @Query("SELECT SUM(p.amountPaid) FROM Payment p WHERE p.paymentDate >= :startDate")
    Double sumPaymentsSince(@Param("startDate") LocalDate startDate);

    // Added: Sum all payments
    @Query("SELECT SUM(p.amountPaid) FROM Payment p")
    Double sumAllPayments();

    // Added: Count pending payments
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.status = 'PENDING'")
    Long countPendingPayments();

    // Added: Get payment statistics by month
    @Query(value = """
        SELECT DATE_FORMAT(p.payment_date, '%Y-%m') as month, 
               COUNT(*) as paymentCount, 
               SUM(p.amount_paid) as totalAmount
        FROM payments p
        WHERE p.payment_date >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
        GROUP BY DATE_FORMAT(p.payment_date, '%Y-%m')
        ORDER BY month DESC
        """, nativeQuery = true)
    List<Object[]> getPaymentStatisticsByMonth();
}
