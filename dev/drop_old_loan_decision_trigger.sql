-- ============================================================================
-- Remove the old loan-decision trigger (from docs/loan-approved-all-members.sql).
-- The app now sends these notices itself (approveLoan / rejectLoan, SW v459):
--   • the member who asked: their personal approved / not-approved message
--   • every other active member: an announcement (in-app + SMS + push)
-- Keeping the trigger would send duplicate in-app notices. Changes no money data.
-- ============================================================================

DROP TRIGGER IF EXISTS trg_notify_member_loan_decision ON public.loan_requests;
DROP FUNCTION IF EXISTS public.notify_member_on_loan_decision();

-- Check: should return no rows
SELECT tgname FROM pg_trigger WHERE tgname = 'trg_notify_member_loan_decision';
