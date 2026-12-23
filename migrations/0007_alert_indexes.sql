-- D1's free plan allows 5 million row reads a day, and a query without an
-- index reads the whole table.
CREATE INDEX alerts_by_first_seen ON alerts (first_seen);
CREATE INDEX alerts_by_last_seen ON alerts (last_seen);
