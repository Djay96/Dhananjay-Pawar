# QuickCaptionsAI - Project Specification

## Overview
QuickCaptionsAI is a web-based application that provides automated transcription services for audio and video files, generating subtitle files in SRT format using OpenAI's Whisper API.

## Core Features

### 1. File Upload & Processing
- **Supported Formats**: Audio and video files (leveraging browser's native file type detection)
- **Upload Method**: Drag-and-drop or file browser selection
- **Processing**: Real-time transcription using OpenAI Whisper API
- **Output**: SRT (SubRip Subtitle) format files

### 2. User Interface
- **Design**: Clean, minimal, responsive design using Tailwind CSS
- **Layout**: Centered form layout with proper spacing and visual feedback
- **States**: Upload, processing, success, and error states with appropriate UI feedback
- **Accessibility**: Form-based interaction with proper labeling and disabled states

#### 2.1 Navigation Menu
- **Type**: Hamburger menu accessible via header icon
- **Menu Items**: 
  - Sign in (authentication functionality)
  - See features (feature overview/tour)
  - Toggle theme (dark/light mode switching)
- **Interaction**: Click-outside-to-close functionality (no close button required)
- **Design**: Modal-style overlay with clean button layout
- **Positioning**: Top-right corner overlay

### 3. API Integration
- **Service**: OpenAI Whisper API (`whisper-1` model by default)
- **Fallback Models**: Configurable via environment variables (`gpt-4o-mini-transcribe`)
- **Response Format**: SRT subtitle format
- **Error Handling**: Comprehensive error handling with user-friendly messages

## Technical Architecture

### Frontend (Next.js App Router)
- **Framework**: Next.js 15.4.6 with React 19.1.0
- **Styling**: Tailwind CSS v4
- **TypeScript**: Full TypeScript implementation
- **Client Components**: Interactive file upload and form handling

### Backend API
- **Runtime**: Node.js runtime
- **Endpoints**: `/api/transcribe` POST endpoint
- **File Handling**: FormData processing with proper validation
- **Response**: Direct SRT file download with appropriate headers

### Deployment
- **Platform**: Vercel (quick-caption-ai.vercel.app)
- **Environment**: Production deployment with environment variable configuration

## Configuration

### Required Environment Variables
```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_TRANSCRIBE_MODEL=whisper-1  # Optional, defaults to whisper-1
```

### Supported File Types
- Audio formats: MP3, WAV, M4A, FLAC, etc.
- Video formats: MP4, MOV, AVI, MKV, etc.
- Size limits: Based on OpenAI API limits

## User Flow

1. **File Selection**: User selects audio/video file via file input
2. **Upload**: File is uploaded to `/api/transcribe` endpoint
3. **Processing**: Server sends file to OpenAI Whisper API
4. **Transcription**: OpenAI processes and returns SRT formatted transcript
5. **Download**: Browser automatically downloads the SRT file as `transcript.srt`

## Error Handling

### Client-Side
- File validation (ensure file is selected)
- Upload state management
- Error display with user-friendly messages
- Loading states during processing

### Server-Side
- Missing API key validation
- File type validation
- OpenAI API error handling
- Network error management
- Proper HTTP status codes

## Performance Considerations

### Current Implementation
- Direct API passthrough to OpenAI
- No local file storage
- Real-time processing without queuing

### Potential Optimizations
- File size validation before upload
- Progress indicators for large files
- Retry mechanisms for failed requests
- Rate limiting protection

## Security Features

### Data Protection
- No permanent file storage
- Files processed in memory only
- API keys secured via environment variables
- No client-side exposure of sensitive data

### Input Validation
- File type restrictions
- FormData validation
- Error boundary protection

## Browser Compatibility
- Modern browsers with FormData support
- File API support required
- ES2018+ JavaScript features

## Dependencies

### Production
- Next.js 15.4.6
- React 19.1.0
- React DOM 19.1.0

### Development
- TypeScript 5+
- Tailwind CSS 4
- ESLint with Next.js config
- PostCSS configuration

## API Specifications

### POST /api/transcribe
**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: FormData with 'file' field containing audio/video file

**Response:**
- Success (200): SRT formatted text file
- Error (400): "Missing file" message
- Error (500): Error message string

**Headers:**
- Content-Type: text/plain; charset=utf-8
- Content-Disposition: attachment; filename="transcript.srt"

## Implementation Plans

### Navigation Menu Implementation Plan

#### Phase 1: Core Components (Immediate)
1. **Header Component Creation**
   - Create `components/Header.tsx` with hamburger icon
   - Position header at top of layout
   - Implement responsive design for mobile/desktop

2. **Hamburger Menu Component**
   - Create `components/HamburgerMenu.tsx`
   - Implement modal-style overlay design
   - Add menu items: Sign in, See features, Toggle theme
   - **Key Requirement**: No close button - use click-outside-to-close only

3. **Click-Outside-to-Close Logic**
   - Use `useEffect` with document event listener
   - Detect clicks outside menu container
   - Close menu when clicking on overlay backdrop
   - Handle escape key for accessibility

4. **State Management**
   - Create `useState` for menu open/close state
   - Manage state in parent component (layout)
   - Pass state down to header and menu components

#### Phase 2: Functionality Integration (Follow-up)
1. **Theme Toggle Implementation**
   - Add dark/light theme context
   - Implement theme switching logic
   - Persist theme preference in localStorage

2. **Authentication Integration**
   - Prepare authentication hooks/context
   - Connect "Sign in" button to auth flow
   - Handle authenticated/unauthenticated states

3. **Feature Tour Implementation**
   - Create feature overview modal/page
   - Connect "See features" to tour component
   - Implement guided tour functionality

#### Technical Specifications
- **Framework**: React with Next.js App Router
- **Styling**: Tailwind CSS for responsive design
- **State**: Local component state with hooks
- **Accessibility**: ARIA labels, keyboard navigation, focus management
- **Animation**: Smooth open/close transitions using Tailwind animations

## Future Considerations
- Multiple output formats (WebVTT, TXT)
- Batch processing capabilities
- Custom model selection UI
- Translation features
- User authentication and history
- File size and duration limits UI
- Real-time transcription streaming
