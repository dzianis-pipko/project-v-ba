// Import Components
import navMenu from './components/nav-menu';
import pageScroll from './components/page-scroll';
import anchorScroll from './components/anchor-scroll';
import forms from './components/forms';
import textarea from './components/textarea';
import wow from './components/wow';
import sliders from './components/sliders';
import dropdown from './components/dropdown';
import webinarsSelects from './components/webinars-selects';
import modal from './components/modal';
import calendar from './components/calendar';
import profile from './components/profile';

// DOM content load
document.addEventListener("DOMContentLoaded", () => {
    // modal();
    webinarsSelects();
    navMenu();
    pageScroll();
    anchorScroll();
    forms();
    textarea();
    wow();
    sliders();
    dropdown();
    profile();
    modal();
    calendar();
})
