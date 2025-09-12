-- Creating the Function to be Used by the Trigger
CREATE OR REPLACE FUNCTION logBookAvailabilityUpdate()
RETURNS TRIGGER AS $$
BEGIN
    -- Insert log record directly into BOOK table
    UPDATE BOOK
    SET Book_Log = CONCAT(
        'Book Availability changed from ', 
        OLD.Book_Availability::TEXT, 
        ' to ', 
        NEW.Book_Availability::TEXT, 
        ' at ', 
        NOW()::TEXT
    )
    WHERE Book_ID = OLD.Book_ID;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Creating Trigger to be innvoked 
CREATE TRIGGER tr_book_availability_update
AFTER UPDATE OF Book_Availability ON BOOK
FOR EACH ROW
WHEN (pg_trigger_depth() = 0)
EXECUTE FUNCTION logBookAvailabilityUpdate();

