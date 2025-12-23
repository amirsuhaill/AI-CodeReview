# 🤖 AI Code Reviewer

> **Expert code analysis powered by Google Gemini AI**

A modern, full-stack web application that provides comprehensive code reviews using advanced AI. Submit your code and receive detailed feedback on quality, performance, security, and best practices.

![AI Code Reviewer](https://img.shields.io/badge/AI-Powered-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

- 🎨 **Premium UI/UX** - Beautiful dark theme with glassmorphism effects
- ⚡ **Real-time Analysis** - Get instant, comprehensive code reviews
- 🔍 **Deep Insights** - Analyzes code quality, performance, security, and scalability
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎯 **Best Practices** - Suggests industry-standard coding patterns
- 🐛 **Bug Detection** - Identifies potential errors and logical flaws
- 🔒 **Security Checks** - Detects common vulnerabilities (SQL injection, XSS, etc.)
- 💡 **Smart Suggestions** - Provides refactored code examples

## 🚀 Demo

The application features a stunning interface with smooth animations and intuitive interactions:

- **Code Input**: Large, syntax-aware textarea for pasting code
- **Loading States**: Beautiful animated feedback during analysis
- **Review Results**: Formatted markdown display with code highlighting
- **Error Handling**: User-friendly error messages and retry functionality

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Google Gemini AI** - AI-powered code analysis
- **dotenv** - Environment configuration

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties, glassmorphism
- **Vanilla JavaScript** - No framework dependencies for optimal performance

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-code-reviewer.git
   cd ai-code-reviewer
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

4. **Start the backend server**
   ```bash
   npm start
   # or for development with auto-reload
   nodemon server.js
   ```

5. **Open the frontend**
   
   Simply open `frontend/index.html` in your browser, or use a local server:
   ```bash
   cd ../frontend
   # Using Python
   python -m http.server 8000
   # Or using Node.js
   npx serve
   ```

## 📖 Usage

1. **Start the Backend**: Make sure the backend server is running on port 3000
2. **Open the Frontend**: Navigate to `frontend/index.html` in your browser
3. **Submit Code**: Paste your code into the input area
4. **Get Review**: Click "Review Code" or press `Cmd/Ctrl + Enter`
5. **Review Results**: Read the comprehensive AI-generated feedback

### Example

**Input:**
```javascript
function sum(){
   return a+b;
}
```

**AI Review Output:**
- Identifies undefined variables `a` and `b`
- Suggests proper parameter usage
- Provides corrected code example
- Includes usage demonstrations

## 🏗️ Project Structure

```
ai-code-reviewer/
├── backend/
│   ├── src/
│   │   ├── controller/
│   │   │   └── ai.controller.js    # Request handlers
│   │   ├── routes/
│   │   │   └── ai.routes.js        # API routes
│   │   ├── services/
│   │   │   └── ai.service.js       # Gemini AI integration
│   │   └── app.js                  # Express app configuration
│   ├── server.js                   # Server entry point
│   ├── package.json
│   └── .env                        # Environment variables
│
├── frontend/
│   ├── index.html                  # Main HTML file
│   ├── style.css                   # Comprehensive styles
│   └── script.js                   # Frontend logic & API calls
│
└── README.md
```

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effect on cards
- **Gradient Accents**: Vibrant cyan, purple, and pink gradients
- **Smooth Animations**: Fade-ins, transitions, and micro-interactions
- **Custom Scrollbars**: Styled for consistency
- **Responsive Layout**: Mobile-first design approach
- **Dark Theme**: Easy on the eyes for long coding sessions

## 🔌 API Endpoints

### POST `/ai/response`

Submit code for AI review.

**Request Body:**
```json
{
  "prompt": "your code here"
}
```

**Response:**
```
Detailed AI-generated code review as plain text
```

**Status Codes:**
- `200` - Success
- `400` - Bad request (missing prompt)
- `500` - Server error

## 🧪 Testing

The application has been thoroughly tested:

- ✅ API integration verified
- ✅ UI responsiveness confirmed
- ✅ Error handling validated
- ✅ Cross-browser compatibility checked

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Amir Suhail**

## 🙏 Acknowledgments

- Google Gemini AI for powering the code analysis
- The open-source community for inspiration

## 🔮 Future Enhancements

- [ ] Syntax highlighting with Prism.js or Highlight.js
- [ ] Local storage for review history
- [ ] Multi-language support with auto-detection
- [ ] Export reviews as PDF or Markdown
- [ ] Dark/Light theme toggle
- [ ] User authentication
- [ ] Code diff visualization
- [ ] Integration with GitHub/GitLab

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

<div align="center">
  <p>Built with ❤️ by Amir Suhail</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
