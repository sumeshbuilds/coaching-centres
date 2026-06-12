# Coaching Centre Demo Website Design System

## Goal

Create a high-converting demo website for local coaching centres in Sambalpur, Odisha.

This is not a generic education website. It should feel like a real local coaching institute website built to convert Google Maps visitors into WhatsApp/admission enquiries.

Primary users:
- Parents checking trust, results, location, fees, and contact.
- Students checking subjects, batches, teachers, and admission process.

Primary business goal:
- Get admission enquiries through WhatsApp, phone call, and enquiry form.

## Website Type

Single-page responsive landing website for coaching centres.

It should work for:
- Commerce coaching
- Science coaching
- Arts coaching
- Junior classes
- Competitive exam coaching

The design must be reusable using a data object.

## Visual Style

The website should feel:
- Trustworthy
- Academic
- Local but professional
- Modern, not childish
- Clean and conversion-focused

Avoid:
- Generic “online course” SaaS look
- Overused blue-purple gradients everywhere
- Cartoonish education graphics
- Too much empty space
- Fake international university look
- Heavy animations

Use:
- Warm white/off-white background
- Deep navy / dark slate text
- Accent color based on coaching type
- Rounded cards
- Subtle shadows
- Clean section separation
- Real student/classroom images
- Indian coaching-centre feeling

## Recommended Fonts

Use Google font:
- Primary: Inter
- Heading alternative: Plus Jakarta Sans or Outfit

Font feel:
- Headings should be bold and confident.
- Body text should be simple and readable.
- Avoid decorative fonts.

## Color System

Base colors:
- Background: #FFFDF7 or #F8FAFC
- Text primary: #0F172A
- Text secondary: #475569
- Border: #E2E8F0
- Card background: #FFFFFF

Theme colors by coaching niche:

Commerce:
- Primary: #0F766E
- Accent: #F59E0B
- Soft background: #ECFDF5

Science:
- Primary: #2563EB
- Accent: #22C55E
- Soft background: #EFF6FF

Arts:
- Primary: #7C3AED
- Accent: #F97316
- Soft background: #F5F3FF

Competitive Exams:
- Primary: #DC2626
- Accent: #F59E0B
- Soft background: #FEF2F2

Junior Classes:
- Primary: #0891B2
- Accent: #F97316
- Soft background: #ECFEFF

## Layout Width

Use max-width:
- Main container: 1180px
- Section padding desktop: 80px top/bottom
- Section padding mobile: 48px top/bottom
- Horizontal padding mobile: 20px

## Navigation

Sticky top navigation.

Desktop:
- Left: Institute logo/name
- Middle: Home, Courses, Batches, Results, Contact
- Right: Call button + WhatsApp button

Mobile:
- Logo/name
- Menu icon
- Full-screen or dropdown mobile menu
- Sticky bottom CTA bar with Call and WhatsApp buttons

Navbar should include:
- Small logo icon, like graduation cap/book/building
- Institute name
- “Admissions Open 2026” small pill

## Hero Section

Hero must be the strongest section.

Layout:
- Desktop: two columns
- Left: headline, subheadline, trust badges, CTA buttons
- Right: image card/collage + enquiry form card
- Mobile: text first, image/form below

Hero headline examples:
- “Commerce Coaching in Sambalpur Built for Better Results”
- “Focused Science Coaching for School & Competitive Foundation”
- “Arts Specialist Coaching for Serious Students”

Use dynamic headline:
“{Institute Name} — Trusted {Niche} Coaching in Sambalpur”

Hero subheadline:
“Clear concepts, regular tests, personal attention, and exam-focused preparation for students who want consistent improvement.”

Hero trust badges:
- 4.9 Google rating
- 400+ student reviews
- Admissions Open 2026
- Near {Local Area}

Hero CTA buttons:
Primary:
“Enquire on WhatsApp”

Secondary:
“View Courses”

Third small link:
“Call Now”

Right side visual:
Create a premium image card using real classroom/student image.
Overlay small cards:
- “Weekly Tests”
- “Doubt Clearing”
- “Parent Updates”
- “Result Focused”

Use icons for each card.

Hero should include one enquiry form card:
Fields:
- Student Name
- Class / Course
- Phone Number
- Submit button: “Request Callback”

Form can be frontend only. On submit, show success toast/message:
“Demo form submitted. In real website, this will send enquiry to WhatsApp/Google Sheet.”

## Banner Images

Use real-looking education images.

Image style:
- Students studying
- Teacher explaining
- Notebook/classroom
- Exam preparation mood

Use image cards with:
- rounded-2xl
- object-cover
- subtle shadow
- overlay gradient
- no stretched images

Suggested external image URLs:

Hero:
https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80

Classroom:
https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80

Study:
https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80

Books:
https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80

If image fails, show a gradient fallback with icons.

## Section Order

### 1. Top Announcement Bar

Small strip above navbar.

Text:
“Admissions Open for 2026 batches · Limited seats available · Call {phone}”

Use accent background or soft theme background.

### 2. Hero Section

Must include:
- Institute name
- Niche
- Google rating/review count
- Local area
- WhatsApp CTA
- Call CTA
- Demo enquiry form
- Real coaching-related image

### 3. Trust Proof Section

Create 4 cards:
- Google Rating
- Student Reviews
- Weekly Tests
- Doubt Support

Example:
“4.9/5 Rating”
“471+ Google Reviews”
“Regular Mock Tests”
“Personal Doubt Clearing”

Use actual rating/review data from business data.

### 4. Courses Section

Grid of course cards.

Each course card:
- Icon
- Course name
- Short explanation
- Class range / target
- CTA: “Ask Batch Timing”

For Commerce coaching:
- +2 Commerce
- B.Com Foundation
- CA Foundation Basics
- Accountancy & Business Studies
- Economics
- Tax / Costing Basics

For Science coaching:
- Class 8–10 Science
- Class 11–12 Biology
- Class 11–12 Physics
- Class 11–12 Chemistry
- NEET Foundation
- Board Exam Preparation

For Arts coaching:
- History
- Political Science
- Geography
- Odia / English
- +2 Arts
- Graduation Foundation

### 5. Why Choose Us Section

Two-column layout:
Left: image or illustration card
Right: list of benefits

Benefits:
- Concept-first teaching
- Regular tests and feedback
- Small batch attention
- Doubt-clearing support
- Parent/student communication
- Exam-oriented notes

Each benefit must have an icon.

### 6. Batch Schedule Section

Show batch cards.

Cards:
- Morning Batch
- Afternoon Batch
- Evening Batch
- Weekend Test Batch

Each card:
- Time
- Best for
- Seats status
- CTA: “Check Availability”

Do not show exact fake fees unless provided. Use:
“Fees details available on enquiry.”

### 7. Results / Student Success Section

Create a section that looks real but demo-safe.

Use:
- “Recent Student Improvements”
- “Board Exam Focus”
- “Mock Test Performance”
- “Regular Practice”

Do not create fake topper names or fake marks.

Use safe copy:
“Result section can be updated with real student achievements, photos, and testimonials.”

Include placeholder testimonial cards:
- “The teachers explain concepts clearly.”
- “Regular tests helped me improve.”
- “Doubt clearing sessions are very useful.”

Label them as demo testimonials if needed.

### 8. Faculty Section

Create 3 faculty cards.

Since real names are not available, use generic:
- Senior Commerce Faculty
- Science Faculty
- Arts Faculty
- Mathematics Faculty

Each card:
- Subject
- Experience placeholder: “Experience details can be added”
- Teaching focus

Avoid fake names.

### 9. Location Section

Include:
- Address
- Google Maps style card
- Nearby landmark
- Button: “Open in Google Maps”
- Button: “Call for Direction”

Use iframe only if exact embed is available. Otherwise create a map placeholder card with address and Google Maps link.

### 10. FAQ Section

Accordion style.

FAQs:
1. How can I take admission?
2. Are demo classes available?
3. What courses are available?
4. Do you provide doubt clearing?
5. How can I contact the institute?
6. Where is the institute located?

Answers should be simple and local.

### 11. Final CTA Section

Strong final block.

Text:
“Want to know the right batch for your course?”

Buttons:
- WhatsApp Now
- Call Institute
- Request Callback

### 12. Footer

Footer should include:
- Institute name
- Address
- Phone
- Courses
- Quick links
- Copyright
- Small line: “Website demo created for presentation purpose.”

## Components Required

Create reusable components:
- Navbar
- Hero
- TrustStats
- CourseCard
- WhyChooseUs
- BatchCard
- Testimonials
- FacultyCard
- LocationSection
- FAQAccordion
- FinalCTA
- Footer
- StickyMobileCTA

## Icons

Use lucide-react icons.

Recommended icons:
- GraduationCap
- BookOpen
- Phone
- MessageCircle
- MapPin
- Star
- Users
- CalendarDays
- Clock
- ClipboardCheck
- Trophy
- ShieldCheck
- NotebookPen
- UserCheck
- Menu
- X
- CheckCircle

Icons should be used consistently.
No random icon overload.

## Data Object Structure

The website should be powered by a single data object like this:

```ts
const institute = {
  name: "Lalan Commerce Coaching",
  niche: "Commerce Coaching",
  area: "Modipada, Sambalpur",
  city: "Sambalpur",
  rating: "4.9",
  reviews: "471+",
  phone: "+91 93482 97994",
  whatsapp: "919348297994",
  address: "Infront of Church Gate, near G.M University, Christian Para, Modipada, Sambalpur, Odisha 768001",
  mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJeaYEaIkWIToR131sXBFgeNk",
  theme: "commerce",
  admissionStatus: "Admissions Open 2026",
  headline: "Trusted Commerce Coaching in Sambalpur",
  subheadline: "Build strong concepts in Accountancy, Business Studies, Economics and commerce subjects with regular practice and personal guidance.",
  courses: [
    {
      title: "+2 Commerce",
      description: "Focused preparation for school and board-level commerce students.",
      target: "Class 11–12"
    },
    {
      title: "Accountancy",
      description: "Step-by-step concept learning, practice questions and exam preparation.",
      target: "Commerce Students"
    },
    {
      title: "Business Studies",
      description: "Simple explanation, notes, revision and answer-writing practice.",
      target: "Class 11–12"
    },
    {
      title: "Economics",
      description: "Clear understanding of theory, diagrams and numerical concepts.",
      target: "Commerce Students"
    }
  ]
}