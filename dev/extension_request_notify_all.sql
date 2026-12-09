-- ============================================================================
-- Loan extension request → every active member is told (in-app + SMS + push).
-- Safe to run twice. Changes no money data: it only adds notification rows.
--
-- When a member asks for an extension, the database itself writes:
--   • the President: "loan_extension_requested" (the one to approve)
--   • every other active member: "loan_extension_announcement"
-- The existing notify-email function sends SMS/push for both types, and still applies the
-- notifications toggle (off → President only), the duplicate check and the daily SMS cap.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.notify_all_on_extension_request()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  who      TEXT;
  owed     NUMERIC;
  renew    DATE;
  msg      TEXT;
  m        RECORD;
BEGIN
  SELECT full_name INTO who FROM profiles WHERE id = NEW.profile_id;
  SELECT GREATEST(0, COALESCE(principal, 0) - COALESCE(principal_paid, 0)), renewal_or_return_date
    INTO owed, renew
    FROM current_loans WHERE id = NEW.loan_id;

  msg := COALESCE(who, 'A member') || ' has requested a 1-year extension for their loan of ₹'
         || to_char(COALESCE(owed, 0), 'FM99,99,99,990')
         || CASE WHEN renew IS NOT NULL THEN ' (renewal: ' || to_char(renew, 'DD Mon YYYY') || ')' ELSE '' END
         || '.';

  FOR m IN SELECT id, role FROM profiles WHERE status = 'active' AND id <> NEW.profile_id LOOP
    INSERT INTO notifications (profile_id, type, title, body, related_id, is_read)
    VALUES (
      m.id,
      CASE WHEN m.role = 'president' THEN 'loan_extension_requested' ELSE 'loan_extension_announcement' END,
      'Loan extension requested',
      msg,
      NEW.loan_id,
      false
    );
  END LOOP;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_extension_request_notify_all ON loan_extension_requests;
CREATE TRIGGER trg_extension_request_notify_all
  AFTER INSERT ON loan_extension_requests
  FOR EACH ROW WHEN (NEW.status = 'pending')
  EXECUTE FUNCTION public.notify_all_on_extension_request();

-- Check: should list the trigger once
SELECT tgname FROM pg_trigger WHERE tgname = 'trg_extension_request_notify_all';
