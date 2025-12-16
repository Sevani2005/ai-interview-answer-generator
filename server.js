const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

function generateMockAnswer(question) {
  const q = question.toLowerCase().trim();

  if (q.includes('what is react')) {
    return 'React is a popular JavaScript library used to build user interfaces, especially single-page applications. It lets developers create reusable components and efficiently update the UI when the underlying data changes.';
  }

  if (q.includes('tell me about yourself')) {
    return 'I am a motivated learner with a strong interest in web development, familiar with HTML, CSS, JavaScript, and Node.js. I enjoy building small full-stack projects like this AI Interview Answer Generator to understand how frontend and backend work together and to improve my problem-solving skills.';
  }

  if (q.includes('why should we hire you')) {
    return 'You should consider hiring me because I am consistent, eager to learn, and comfortable working with modern web technologies like JavaScript, Node.js, and Express. I actively build projects, take feedback seriously, and I am willing to put in the effort needed to contribute to real-world applications and grow with the team.';
  }

  if (q.includes('what are your strengths')) {
    return 'My strengths are consistency, willingness to learn, and the ability to break down complex problems into smaller, manageable steps. I focus on writing clean, readable code and I am comfortable asking questions, researching, and iterating until I reach a good solution.';
  }

  if (q.includes('what are your weaknesses')) {
    return 'One of my weaknesses is that I sometimes take extra time to make things perfect. I am working on this by setting clear priorities, asking for feedback earlier, and focusing on delivering a working solution first and then improving it step by step.';
  }

  return `
Thank you for the question: "${question}".

In my experience, I approach this topic by first understanding the core problem, then breaking it down into smaller parts and addressing each part step by step. I focus on writing clean, maintainable code and always keep scalability and readability in mind.

I also believe in clear communication with the team, regularly sharing progress and asking for feedback when needed. When I face challenges, I take time to research best practices, review documentation, and learn from past projects.

Overall, this question highlights the importance of thoughtful design, continuous learning, and collaboration, which are all values I bring to any role.
  `.trim();
}

app.post('/generate-answer', (req, res) => {
  const { question } = req.body;

  if (!question || question.trim() === '') {
    return res.status(400).json({
      error: 'Please provide an interview question in the request body.',
    });
  }

  const answer = generateMockAnswer(question);

  res.json({ answer });
});
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
