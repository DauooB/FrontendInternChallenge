
CREATE TABLE IF NOT EXISTS courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    progress INTEGER NOT NULL DEFAULT 0,
    icon_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


INSERT INTO courses (title, progress, icon_name) VALUES
    ('Advanced React Patterns', 75, 'Code'),
    ('Next.js Fullstack Masterclass', 40, 'Layers'),
    ('Framer Motion Animations', 90, 'MonitorPlay'),
    ('Tailwind CSS Advanced UI', 20, 'Palette'),
    ('Data Structure and Algorithms', 10, 'Code'),
    ('Cybersecurity', 30, 'Computer');
