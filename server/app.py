from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import datetime

app = Flask(__name__)
CORS(app)

# Candidate Portfolio Profile Meta
CANDIDATE_PROFILE = {
    "name": "Tamilselvan A",
    "role": "Computer Science & Engineering Student | Python Developer | AI/ML Enthusiast",
    "cgpa": 8.01,
    "email": "tamilselvan200613@gmail.com",
    "phone": "+91 9342371751",
    "institution": "SRM Institute of Science and Technology, Ramapuram, Chennai",
    "primary_stack": ["Python", "Flask", "AI/ML", "NLP", "Computer Vision", "React", "MySQL"],
    "github": "https://github.com/tamil200613",
    "linkedin": "https://www.linkedin.com/in/tamilselvan-a-636935331"
}

# Projects Data Endpoint Source
PROJECTS = [
    {
        "id": "ai-resume-analysis",
        "title": "AI Resume Analysis & Job Recommendation System",
        "github": "https://github.com/tamil200613/AI-RESUME-ANALYSIS-AND-JOB-RECOMMENDATION.git",
        "tech": ["Python", "Flask", "Scikit-learn", "NLP", "HTML", "CSS", "JavaScript"],
        "featured": True
    },
    {
        "id": "ai-powered-learning",
        "title": "AI-Powered Learning Platform",
        "github": "https://github.com/tamil200613/AI-POWERED-LEARNING.git",
        "tech": ["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript"],
        "featured": False
    },
    {
        "id": "emotion-detection",
        "title": "Real-Time Emotion Detection System",
        "github": "https://github.com/tamil200613/Emotion_model",
        "tech": ["Python", "TensorFlow", "Keras", "OpenCV", "Haar Cascade", "CNN"],
        "featured": False
    },
    {
        "id": "employee-management",
        "title": "Employee Management System",
        "github": "https://github.com/tamil200613",
        "tech": ["Python", "Flask", "MySQL", "HTML", "CSS", "Bootstrap"],
        "featured": False
    }
]

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "candidate": CANDIDATE_PROFILE["name"],
        "framework": "Python Flask 3.0"
    })

@app.route('/api/profile', methods=['GET'])
def get_profile():
    return jsonify(CANDIDATE_PROFILE)

@app.route('/api/projects', methods=['GET'])
def get_projects():
    return jsonify({
        "total": len(PROJECTS),
        "projects": PROJECTS
    })

@app.route('/api/contact', methods=['POST'])
def handle_contact():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    subject = data.get('subject', '').strip()
    message = data.get('message', '').strip()

    if not name or not email or not subject or not message:
        return jsonify({
            "success": False,
            "error": "All fields (name, email, subject, message) are required."
        }), 400

    # Log submission to server console
    print(f"[{datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] New Recruiter Inquiry from {name} ({email}) - Subject: {subject}")

    return jsonify({
        "success": True,
        "message": f"Thank you {name}, your inquiry has been received! Tamilselvan A will reply to {email} shortly.",
        "received_at": datetime.datetime.now(datetime.timezone.utc).isoformat()
    }), 200

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    print(f"Starting Python Flask Backend for Tamilselvan A Portfolio on http://127.0.0.1:{port}")
    app.run(host='0.0.0.0', port=port, debug=True)
