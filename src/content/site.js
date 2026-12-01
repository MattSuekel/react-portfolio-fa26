import portrait from '../assets/mecrop.jpg';

export const site = {
  name: 'Matthew Suekel',
  skipLinkLabel: 'Skip to content',
  description: 'Matthew Suekel’s portfolio',
  pageTitles: {
    '/': '',
    '/projects': 'Projects',
    '/contact': 'Contact',
    '/auth': 'Log In',
    '/manage-projects': 'Manage Projects',
  },
  portrait: {
    src: portrait,
    alt: 'picture of matthew suekel',
  },
  navigation: [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/contact', label: 'Contact' },
  ],
  home: {
    heading: 'Bio',
    paragraphs: [
      'Whether it’s a photograph or a book, I love seeing things come to life in the world of print. The same goes for the digital world, unfortunately, we spend way too much time staring at our rectangles of doom. So I like making that experience a bit more enjoyable.',
      'Here lives a selection of my projects and writing. If things have not been updated in a while, I am probably out on a bike or the trail.',
    ],
    projectsHeading: 'Projects',
    viewAllLabel: 'View all',
  },
  projects: {
    heading: 'Projects',
    introduction: 'A selection of some of my projects',
  },
  project: {
    yearLabel: 'Year',
    typeLabel: 'Type',
    linkLabel: 'Link',
    defaultLinkText: 'live site',
    aboutHeading: 'About the project',
    galleryHeading: 'Gallery',
    openImageLabel: 'Open image at full size in a new tab',
    imageLabel: 'image',
    imagesLabel: 'images',
    nextLabel: 'Next project',
  },
  contact: {
    heading: 'Contact',
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    submitLabel: 'Send message',
    sendingLabel: 'Sending...',
    requiredMessage: 'Please fill in all fields.',
    successMessage: 'Thanks for reaching out! I will get back to you shortly',
    errorMessage: 'could not send your message :( please try again.',
  },
  footer: {
    loginLabel: 'log in',
    manageLabel: 'manage projects',
    logoutLabel: 'log out',
  },
  error: {
    heading: 'Error',
    message: 'An unexpected error occurred.',
    serverHeading: 'Server Error',
    serverMessage: 'Something went wrong while loading this page.',
    notFoundHeading: 'Page Not Found',
    notFoundMessage: 'Unable to locate the requested page or resource.',
    homeLabel: 'Return home',
  },
};
