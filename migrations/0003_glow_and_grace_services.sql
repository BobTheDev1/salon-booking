-- Retire the starter services while preserving their links to past appointments.
UPDATE services
SET active = 0
WHERE (id, name) IN (
  (1, 'Gel Manicure'),
  (2, 'Classic Manicure'),
  (3, 'Spa Pedicure'),
  (4, 'Polish Change'),
  (5, 'Nail Art Chat'),
  (6, 'Mani + Pedi Package')
);

INSERT INTO services (name, duration, price) VALUES
  ('Haircut', 30, 25),
  ('Hair Coloring', 90, 65);
