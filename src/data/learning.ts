export interface Course {
  title: string
  provider: string
  /** Month and year shown on the certificate, e.g. 'March 2027' */
  completed: string
  /** Link to the certificate, if there is one */
  url?: string
}

/**
 * Courses you have COMPLETED. The "Continued learning" section on /about stays hidden
 * while this is empty. Only add a course once you have actually finished it.
 */
export const completedCourses: Course[] = []

/*
 * Ideas to choose from. NOT shown on the website and not qualifications.
 * Check each is still offered before enrolling.
 *   HTML and CSS, responsive design   freeCodeCamp: Responsive Web Design
 *   JavaScript fundamentals           freeCodeCamp: JavaScript
 *   UX/UI design fundamentals         Google UX Design certificate (Coursera)
 *   Digital marketing fundamentals    Google Digital Marketing & E-commerce certificate (Coursera)
 *   Social media marketing            Meta Social Media Marketing certificate (Coursera)
 *   Google Analytics fundamentals     Google Skillshop: Google Analytics
 *   SEO fundamentals                  HubSpot Academy: SEO
 *   Git and version control           GitHub Skills: Introduction to GitHub
 */
