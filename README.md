# 📧 Email Writer Assistant

🤖 An AI-powered email reply generator that integrates with Gmail through a Chrome extension and Spring Boot backend service.

## 📋 Overview

This project consists of two main components:

- **🔧 Backend Service**: A Spring Boot REST API that generates email replies using Google's Gemini AI
- **🌐 Chrome Extension**: A browser extension that integrates with Gmail to provide AI-powered email composition

## ✨ Features

- 🤖 **AI-Powered Replies**: Generate contextual email responses using Google Gemini AI
- 🎨 **Multiple Tone Options**: Choose from friendly, formal, or casual tones
- 🌐 **Gmail Integration**: Seamless integration with Gmail interface
- ⚡ **Real-time Generation**: Fast email reply generation with live preview
- 🔒 **CORS Configured**: Properly configured for Gmail domain access
- 🎯 **Smart Content Detection**: Automatically detects email content and context
- 💡 **Intelligent Formatting**: Auto-formats responses with proper greetings and signatures

## 🏗️ Architecture

```
┌─────────────────┐    HTTP POST    ┌──────────────────┐    API Call    ┌─────────────────┐
│  Gmail + Chrome │ ──────────────► │  Spring Boot     │ ─────────────► │  Google Gemini  │
│  Extension      │                 │  Backend         │                │  AI API         │
└─────────────────┘                 └──────────────────┘                └─────────────────┘
```

## 📁 Project Structure

```
├── email-writer/                 # Spring Boot backend
│   ├── src/main/java/com/email/writer/
│   │   ├── EmailReplayApplication.java      # Main application class
│   │   ├── controller/
│   │   │   └── EmailGeneratorController.java # REST API controller
│   │   ├── service/
│   │   │   └── EmailGeneratorService.java   # AI integration service
│   │   └── dto/
│   │       └── EmailRequest.java            # Request DTO
│   ├── src/main/resources/
│   │   └── application.yml                  # Configuration
│   └── pom.xml                             # Maven dependencies
└── email_writer_ext/             # Chrome extension
    ├── manifest.json              # Extension manifest
    ├── content.js                 # Gmail integration script
    ├── content.css                # Extension styles
    └── icon/                      # Extension icons
```

## 🛠️ Technology Stack

### 🔧 Backend

- ☕ **Java 23**
- 🍃 **Spring Boot 3.4.10**
- 🔄 **Spring WebFlux** (for reactive HTTP calls)
- 🏷️ **Lombok** (for boilerplate reduction)
- 📦 **Maven** (build tool)

### 🎨 Frontend

- 🌐 **Chrome Extension Manifest V3**
- 📜 **Vanilla JavaScript**
- 🎨 **CSS3**

### 🤖 AI Integration

- 💎 **Google Gemini 2.0 Flash API**

## 🚀 Getting Started

### 📋 Prerequisites

- ☕ Java 23 or higher
- 📦 Maven 3.6+
- 🌐 Chrome browser
- 🔑 Google Gemini API key

### 🔧 Backend Setup

1. **📥 Clone the repository**

   ```bash
   git clone <repository-url>
   cd email-writer
   ```

2. **🔑 Configure API Key**

   Update `src/main/resources/application.yml` with your Gemini API key:

   ```yaml
   gemini:
     api:
       url: https://generativelanguage.googleapis.com
       key: YOUR_GEMINI_API_KEY_HERE
   ```

3. **🏗️ Build and run the application**

   ```bash
   ./mvnw spring-boot:run
   ```

   Or using Maven directly:

   ```bash
   mvn spring-boot:run
   ```

4. **✅ Verify the service**

   The backend will start on `http://localhost:8080`

### 🌐 Chrome Extension Setup

1. **🔧 Open Chrome Extensions**

   - Navigate to `chrome://extensions/`
   - Enable "Developer mode"

2. **📂 Load the extension**

   - Click "Load unpacked"
   - Select the `email_writer_ext` folder

3. **✅ Verify installation**
   - The extension should appear in your extensions list
   - Navigate to Gmail to see the AI button in compose windows

## 📖 Usage

### 🎯 Using the Extension

1. **📧 Open Gmail** and start composing or replying to an email
2. **✍️ Write your initial content** or context in the compose window
3. **✨ Click the "✨ AI" button** in the toolbar
4. **🎨 Select your preferred tone**:
   - 😊 **Friendly**: Warm and approachable
   - 🎩 **Formal**: Professional and polite
   - 😎 **Casual**: Relaxed and informal
5. **🚀 Click "Generate"** to create your AI-powered reply
6. **📝 Review and edit** the generated content as needed

### 🔌 API Usage

You can also use the backend API directly:

```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
    "emailContent": "Thank you for your inquiry about our services.",
    "tone": "friendly"
  }'
```

## 📚 API Documentation

### 📤 Generate Email Reply

**🎯 Endpoint**: `POST /api/email/generate`

**📥 Request Body**:

```json
{
  "emailContent": "string", // The original email content or context
  "tone": "string" // Optional: "friendly", "formal", or "casual"
}
```

**📤 Response**:

```json
{
  "generatedContent": "string" // The AI-generated email reply
}
```

**🔒 CORS**: Configured to allow requests from `https://mail.google.com`

## ⚙️ Configuration

### 🔧 Backend Configuration

The application can be configured via `application.yml`:

```yaml
spring:
  application:
    name: email-replay

gemini:
  api:
    url: https://generativelanguage.googleapis.com
    key: YOUR_API_KEY_HERE
```

### 🌐 Extension Configuration

The extension is configured via `manifest.json` and includes:

- 🔐 Gmail domain permissions
- 💉 Content script injection
- 🔗 API endpoint configuration in `content.js`

## 👨‍💻 Development

### 🏗️ Building the Backend

```bash
# 🧹 Clean and compile
./mvnw clean compile

# 🧪 Run tests (when available)
./mvnw test

# 📦 Package the application
./mvnw package
```

### 🐛 Debugging the Extension

1. 🔧 Open Chrome DevTools on Gmail
2. 📊 Check the Console tab for extension logs
3. 🔄 Use `chrome://extensions/` to reload the extension during development

## 🔧 Troubleshooting

### ⚠️ Common Issues

1. **🚫 CORS Errors**

   - ✅ Ensure the backend is running on `localhost:8080`
   - 🔍 Verify CORS configuration in `EmailGeneratorController.java`

2. **🔑 API Key Issues**

   - ✅ Check that your Gemini API key is valid and properly configured
   - 🔐 Ensure the API key has necessary permissions

3. **🌐 Extension Not Loading**

   - ✅ Verify the extension is enabled in Chrome
   - 🐛 Check for JavaScript errors in the browser console
   - 🔄 Reload the extension after making changes

4. **🔘 Button Not Appearing**
   - 📧 Gmail's interface changes frequently; the extension uses multiple selectors
   - 🔍 Check browser console for injection errors

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a feature branch
3. ✏️ Make your changes
4. 🧪 Test thoroughly
5. 📤 Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔐 Security Notes

- 🔑 **API Key Security**: Never commit API keys to version control
- 🌐 **CORS Configuration**: The backend is configured specifically for Gmail integration
- 🛡️ **Extension Permissions**: The extension requests minimal necessary permissions

## 🚀 Future Enhancements

- [ ] 🔄 Support for multiple AI providers
- [ ] 📝 Email template management
- [ ] 🎨 Custom tone definitions
- [ ] 💬 Conversation context awareness
- [ ] 🌍 Multi-language support
- [ ] ⏰ Email scheduling integration
- [ ] 📊 Analytics and usage tracking
- [ ] 🎯 Smart reply suggestions
- [ ] 📱 Mobile app integration
- [ ] 🔍 Email sentiment analysis
