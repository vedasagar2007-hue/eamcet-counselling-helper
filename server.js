require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const RETELL_API_KEY = process.env.RETELL_API_KEY;
const RETELL_AGENT_ID = process.env.RETELL_AGENT_ID || '';
const RETELL_LLM_ID = process.env.RETELL_LLM_ID || 'llm_3e3a4cc6770959dd5e62938aa402';

app.use(express.json());
app.use(express.static(__dirname));

const buildReply = (message) => {
  const text = message.toLowerCase().trim();

  if (!text) {
    return 'Please ask a question about colleges, branches, rank, or preparation.';
  }

  if (text.includes('hi') || text.includes('hello') || text.includes('hey')) {
    return 'Hello! I can help you with EAMCET branch selection, college suggestions, and preparation advice.';
  }

  if (text.includes('branch') || text.includes('course') || text.includes('stream')) {
    return 'Based on a strong score, good options are CSE, AI & ML, ECE, and Mechanical with robotics. If your rank is below 15k, CSE and AI-related branches are realistic targets.';
  }

  if (text.includes('college') || text.includes('best college') || text.includes('college list')) {
    return 'Good target colleges include JNTU Hyderabad, CBIT, VNR VJIET, GITAM, and SRM. You can also shortlist reliable private options based on your rank and preferred branch.';
  }

  if (text.includes('rank') || text.includes('cutoff') || text.includes('score')) {
    return 'For EAMCET, a higher rank usually means more competitive branches such as CSE and AI. If your expected rank is under 20k, you have a realistic chance at top government and reputed private colleges.';
  }

  if (text.includes('cse') || text.includes('ai') || text.includes('ml')) {
    return 'CSE and AI/ML are the most popular engineering branches. They usually need strong mathematics performance and a competitive rank, but they offer excellent placement opportunities.';
  }

  if (text.includes('ece') || text.includes('electronics')) {
    return 'ECE is a strong option if you enjoy circuits, electronics, and communication systems. It is also a good fit for VLSI, embedded systems, and core electronics roles.';
  }

  if (text.includes('mechanical') || text.includes('civil') || text.includes('eee')) {
    return 'Mechanical, Civil, and EEE can still be rewarding if you prefer core engineering and hands-on projects. Consider specializations like robotics, design, power systems, or structural engineering.';
  }

  if (text.includes('study') || text.includes('prepare') || text.includes('plan')) {
    return 'Follow a consistent schedule: 2 hours of mathematics daily, 1 hour of physics/chemistry revision, full mock tests once a week, and daily analysis of weak topics.';
  }

  return 'I can help with EAMCET exam planning, branch recommendations, college prediction, and counseling strategy. Try asking: “Which branch should I choose?” or “What colleges fit my rank?”';
};

async function getRetellReply(message) {
  if (!RETELL_API_KEY) {
    return buildReply(message);
  }

  try {
    const response = await fetch('https://api.retellai.com/v2/chat', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RETELL_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        agent_id: RETELL_AGENT_ID,
        llm_id: RETELL_LLM_ID,
        messages: [{ role: 'user', content: message }]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Retell API request failed');
    }

    const data = await response.json();
    const reply =
      data?.output ||
      data?.reply ||
      data?.message ||
      data?.text ||
      data?.content ||
      data?.choices?.[0]?.message?.content ||
      'I am ready to help with your admission question.';

    return typeof reply === 'string' ? reply : JSON.stringify(reply);
  } catch (error) {
    console.error('Retell chat error:', error.message);
    return buildReply(message);
  }
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/project', (req, res) => {
  res.sendFile(path.join(__dirname, 'project.html'));
});

app.post('/api/chat', async (req, res) => {
  const message = req.body && req.body.message ? req.body.message : '';
  const reply = await getRetellReply(message);

  res.json({ reply, status: 'success' });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
