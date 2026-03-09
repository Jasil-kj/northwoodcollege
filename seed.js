require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_KEY';
const supabase = createClient(supabaseUrl, supabaseKey);

const facultyData = [
    { name: 'Dr. Eleanor Vance', title: 'Professor of AI', department: 'Computer Science', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&fit=crop', description: 'Expert in deep learning and autonomous systems.' },
    { name: 'Prof. Aris Thorne', title: 'Chair of Bioengineering', department: 'Engineering', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&fit=crop', description: 'Pioneer in advanced prosthetics.' },
    { name: 'Dr. Kenji Tanaka', title: 'Dean of Humanities', department: 'Arts & Humanities', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&fit=crop', description: 'Renowned author and historian.' }
];

const departmentData = [
    { name: 'Engineering & Technology', icon: '🚀', description: 'Innovating solutions for tomorrow\'s world through rigorous engineering programs.' },
    { name: 'Sciences & Research', icon: '⚛️', description: 'Fostering discovery through state-of-the-art laboratories and dedicated mentors.' },
    { name: 'Arts & Humanities', icon: '🏛️', description: 'Cultivating critical thinking, creativity, and a deeper understanding of human culture.' }
];

const scholarshipData = [
    { title: 'Presidential Scholarship', description: 'Full tuition coverage for exceptionally gifted students demonstrating leadership.', apply_link: '/enroll.html' },
    { title: 'Innovation Fund', description: 'Grants for students embarking on groundbreaking research and startups.', apply_link: '/enroll.html' },
    { title: 'Global Leaders Grant', description: 'Financial aid for international students showcasing extraordinary potential.', apply_link: '/enroll.html' }
];

const galleryData = [
    { image_url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&fit=crop', caption: 'State of the art campus facilities', category: 'Modern Campus' },
    { image_url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&fit=crop', caption: 'Students collaborating', category: 'Student Life' },
    { image_url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&fit=crop', caption: 'Advanced chemistry lab', category: 'Research Labs' },
    { image_url: 'https://images.unsplash.com/photo-1519452314544-ef29188094dc?w=600&fit=crop', caption: 'Athletics and sports', category: 'Student Life' },
    { image_url: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&fit=crop', caption: 'Library and study halls', category: 'Modern Campus' },
    { image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&fit=crop', caption: 'Robotics and AI research', category: 'Research Labs' }
];

const inquiryData = [
    { name: 'John Doe', email: 'john@example.com', phone: '+1234567890', course: 'coding', message: 'Interested in the full-stack bootcamp starting next month.' },
    { name: 'Jane Smith', email: 'jane@example.com', phone: '+0987654321', course: 'math', message: 'Can I apply for the Presidential Scholarship for this course?' }
];

async function seedData() {
    console.log('Starting dummy data insertion...');

    // Faculty
    const { error: fErr } = await supabase.from('faculty').insert(facultyData);
    if (fErr) console.error('Faculty seed error:', fErr.message);
    else console.log('✅ Faculty seeded');

    // Departments
    const { error: dErr } = await supabase.from('departments').insert(departmentData);
    if (dErr) console.error('Departments seed error:', dErr.message);
    else console.log('✅ Departments seeded');

    // Scholarships
    const { error: sErr } = await supabase.from('scholarships').insert(scholarshipData);
    if (sErr) console.error('Scholarships seed error:', sErr.message);
    else console.log('✅ Scholarships seeded');

    // Gallery
    const { error: gErr } = await supabase.from('gallery').insert(galleryData);
    if (gErr) console.error('Gallery seed error:', gErr.message);
    else console.log('✅ Gallery seeded');

    // Inquiries
    const { error: iErr } = await supabase.from('inquiries').insert(inquiryData);
    if (iErr) console.error('Inquiries seed error:', iErr.message);
    else console.log('✅ Inquiries seeded');

    console.log('Seeding complete! Note: You must manually run the SQL table creation first in your Supabase dashboard.');
}

seedData();
