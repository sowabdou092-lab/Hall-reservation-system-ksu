// Space Data
let spaces = [
    { id: 'office-1', name: 'Office 1', type: 'office', category: 'offices', capacity: 4, location: 'قريب من المدخل', description: 'مكتب خاص', availableTime: '09:00 - 18:00', icon: 'fa-building' },
    { id: 'office-2', name: 'Office 2', type: 'office', category: 'offices', capacity: 4, location: 'قريب من المدخل', description: 'مكتب خاص', availableTime: '09:00 - 18:00', icon: 'fa-building' },
    { id: 'office-3', name: 'Office 3', type: 'office', category: 'offices', capacity: 4, location: 'وسط المكتب', description: 'مكتب خاص', availableTime: '09:00 - 18:00', icon: 'fa-building' },
    { id: 'office-4', name: 'Office 4', type: 'office', category: 'offices', capacity: 4, location: 'وسط المكتب', description: 'مكتب خاص', availableTime: '09:00 - 18:00', icon: 'fa-building' },
    { id: 'meeting-1', name: 'Meeting Room 1', type: 'meeting', category: 'meeting-rooms', capacity: 8, location: 'وسط المكتب', description: 'غرفة اجتماعات كبيرة', availableTime: '08:00 - 20:00', icon: 'fa-users' },
    { id: 'meeting-2', name: 'Meeting Room 2', type: 'meeting', category: 'meeting-rooms', capacity: 6, location: 'قريب من المختبر', description: 'غرفة اجتماعات متوسطة', availableTime: '08:00 - 20:00', icon: 'fa-users' },
    { id: 'lab-1', name: 'Prototyping Lab', type: 'lab', category: 'labs', capacity: 6, location: 'قريب من الورشة', description: 'مختبر النماذج', availableTime: '09:00 - 18:00', icon: 'fa-flask' },
    { id: 'workshop-1', name: 'Training Hall', type: 'workshop', category: 'workshop', capacity: 8, location: 'بجانب المختبر', description: 'قاعة التدريب', availableTime: '09:00 - 18:00', icon: 'fa-tools' },
    { id: 'ws-a1', name: 'A1', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف A', description: 'Station A1', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-a2', name: 'A2', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف A', description: 'Station A2', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-a3', name: 'A3', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف A', description: 'Station A3', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-a4', name: 'A4', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف A', description: 'Station A4', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-b1', name: 'B1', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف B', description: 'Station B1', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-b2', name: 'B2', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف B', description: 'Station B2', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-c1', name: 'C1', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف C', description: 'Station C1', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-c2', name: 'C2', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف C', description: 'Station C2', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-c3', name: 'C3', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف C', description: 'Station C3', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-c4', name: 'C4', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف C', description: 'Station C4', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-d1', name: 'D1', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف D', description: 'Station D1', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-d2', name: 'D2', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف D', description: 'Station D2', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-d3', name: 'D3', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف D', description: 'Station D3', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-d4', name: 'D4', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف D', description: 'Station D4', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-e1', name: 'E1', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف E', description: 'Station E1', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-e2', name: 'E2', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف E', description: 'Station E2', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-f1', name: 'F1', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف F', description: 'Station F1', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-f2', name: 'F2', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف F', description: 'Station F2', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-f3', name: 'F3', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف F', description: 'Station F3', availableTime: '08:00 - 20:00', icon: 'fa-desktop' },
    { id: 'ws-f4', name: 'F4', type: 'workstation', category: 'workstations', capacity: 1, location: 'صف F', description: 'Station F4', availableTime: '08:00 - 20:00', icon: 'fa-desktop' }
];

const savedSpaces = localStorage.getItem('workspaceSpaces');
if (savedSpaces) {
    spaces = JSON.parse(savedSpaces);
}

// Translation object
const translations = {
    ar: {
        // Header
        sysTitle: 'نظام حجز المساحات',
        adminPanel: 'لوحة المسؤول',
        login: 'تسجيل الدخول',
        logout: 'خروج',
        visitor: 'زائر',
        // Sidebar
        searchPlaceholder: 'بحث...',
        filters: 'الفلترة',
        spaceType: 'نوع المساحة',
        capacity: 'السعة',
        location: 'الموقع',
        all: 'الكل',
        offices: 'مكاتب',
        meetingRooms: 'غرف اجتماعات',
        labs: 'مختبرات',
        workshop: 'قاعة تدريب',
        workstations: 'محطات عمل',
        cap1: 'شخص واحد',
        cap2: 'شخصان',
        cap4: '4 أشخاص',
        cap6: '6 أشخاص',
        cap8: '8 أشخاص',
        locEntrance: 'قريب من المدخل',
        locLab: 'قريب من المختبر',
        locWorkshop: 'بجانب قاعة التدريب',
        locCenter: 'وسط المكتب',
        availableOnly: 'المتاحة فقط',
        reset: 'إعادة تعيين',
        // Space Cards
        bookNow: 'احجز الآن',
        statusAvailable: 'متاح',
        statusBooked: 'محجوز',
        statusPending: 'معلق',
        // Categories
        catOffices: 'المكاتب',
        catMeeting: 'غرف الاجتماعات',
        catLabs: 'المختبرات',
        catWorkshop: 'قاعة التدريب',
        catWorkstations: 'محطات العمل',
        // Booking Modal
        bookSpace: 'حجز مساحة',
        date: 'التاريخ',
        startTime: 'وقت البداية',
        chooseTime: 'اختر الوقت',
        durationLabel: 'المدة (ساعات)',
        dur1: 'ساعة واحدة',
        dur2: 'ساعتان',
        dur3: '3 ساعات',
        dur4: '4 ساعات',
        dur8: 'يوم كامل',
        availableTimes: 'الأوقات المتاحة:',
        cancel: 'إلغاء',
        confirmBooking: 'تأكيد الحجز',
        // My Bookings
        myBookings: 'حجوزاتي',
        noBookings: 'لا توجد حجوزات سابقة',
        cancelRequest: 'إلغاء الطلب',
        confirmed: 'مؤكد',
        pendingApproval: 'بانتظار الموافقة',
        rejected: 'مرفوض',
        // Admin Panel
        adminPanelTitle: 'لوحة تحكم المسؤول',
        totalBookings: 'إجمالي الحجوزات',
        totalUsers: 'المستخدمون',
        totalSpaces: 'المساحات',
        pendingBookings: 'الحجوزات المعلقة',
        allBookings: 'جميع الحجوزات',
        manageSpaces: 'إدارة المساحات',
        approve: 'موافقة',
        reject: 'رفض',
        addSpace: 'إضافة مساحة جديدة',
        // Space Form
        spaceName: 'اسم المساحة',
        spaceTypeLabel: 'النوع',
        description: 'الوصف',
        workingHours: 'وقت العمل',
        save: 'حفظ',
        officeOpt: 'مكتب',
        meetingOpt: 'غرفة اجتماعات',
        labOpt: 'مختبر',
        workshopOpt: 'قاعة تدريب',
        workstationOpt: 'محطة عمل',
        // Login
        loginTitle: 'نظام حجز المساحات',
        loginSubtitle: 'مرحباً بك، الرجاء تسجيل الدخول للمتابعة',
        fullName: 'الاسم الكامل',
        username: 'اسم المستخدم',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        loginAsAdmin: 'تسجيل كمسؤول',
        loginBtn: 'تسجيل الدخول',
        welcome: 'مرحباً،',
        adminRole: 'مسؤول',
        fullNamePh: 'أدخل اسمك الكامل',
        usernamePh: 'أدخل اسم المستخدم',
        emailPh: 'أدخل بريدك الإلكتروني',
        passwordPh: 'أدخل كلمة المرور (افتراضي: admin123)',
        // Toasts & Alerts
        toastBooked: 'تم إرسال طلب الحجز! بانتظار موافقة المسؤول',
        toastCancelled: 'تم إلغاء الحجز بنجاح',
        toastApproved: 'تم قبول الحجز',
        toastRejected: 'تم رفض الحجز',
        toastSpaceSaved: 'تم حفظ المساحة بنجاح',
        toastSpaceDeleted: 'تم حذف المساحة بنجاح',
        toastLogout: 'تم تسجيل الخروج بنجاح',
        fillRequired: 'يرجى ملء جميع الحقول المطلوبة',
        wrongPassword: 'كلمة المرور غير صحيحة',
        loginRequired: 'يجب تسجيل الدخول أولاً',
        alreadyBooked: 'هذه المساحة محجوزة حالياً',
        confirmDelete: 'هل أنت متأكد من حذف هذه المساحة؟',
        cannotDelete: 'لا يمكن حذف المساحة لأنها تحتوي على حجوزات نشطة',
        noResults: 'لا توجد نتائج مطابقة',
        edit: 'تعديل',
        delete: 'حذف',
        people: 'أشخاص',
        noAdminPermission: 'لا تملك صلاحيات المسؤول',
        confirmCancelBooking: 'هل أنت متأكد من إلغاء هذا الحجز؟',
        confirmRejectBooking: 'هل أنت متأكد من رفض هذا الحجز؟',
        editSpace: 'تعديل المساحة',
        rowA: 'صف A',
        rowB: 'صف B',
        rowC: 'صف C',
        rowD: 'صف D',
        rowE: 'صف E',
        rowF: 'صف F',
        unknownStatus: 'غير معروف'
    },
    en: {
        // Header
        sysTitle: 'Workspace Booking System',
        adminPanel: 'Admin Panel',
        login: 'Login',
        logout: 'Logout',
        visitor: 'Guest',
        // Sidebar
        searchPlaceholder: 'Search...',
        filters: 'Filters',
        spaceType: 'Space Type',
        capacity: 'Capacity',
        location: 'Location',
        all: 'All',
        offices: 'Offices',
        meetingRooms: 'Meeting Rooms',
        labs: 'Labs',
        workshop: 'Training Hall',
        workstations: 'Workstations',
        cap1: '1 Person',
        cap2: '2 Persons',
        cap4: '4 Persons',
        cap6: '6 Persons',
        cap8: '8 Persons',
        locEntrance: 'Near Entrance',
        locLab: 'Near Lab',
        locWorkshop: 'Next to Training Hall',
        locCenter: 'Office Center',
        availableOnly: 'Available Only',
        reset: 'Reset',
        // Space Cards
        bookNow: 'Book Now',
        statusAvailable: 'Available',
        statusBooked: 'Booked',
        statusPending: 'Pending',
        // Categories
        catOffices: 'Offices',
        catMeeting: 'Meeting Rooms',
        catLabs: 'Labs',
        catWorkshop: 'Training Hall',
        catWorkstations: 'Workstations',
        // Booking Modal
        bookSpace: 'Book Space',
        date: 'Date',
        startTime: 'Start Time',
        chooseTime: 'Choose Time',
        durationLabel: 'Duration (hours)',
        dur1: '1 Hour',
        dur2: '2 Hours',
        dur3: '3 Hours',
        dur4: '4 Hours',
        dur8: 'Full Day',
        availableTimes: 'Available Times:',
        cancel: 'Cancel',
        confirmBooking: 'Confirm Booking',
        // My Bookings
        myBookings: 'My Bookings',
        noBookings: 'No bookings found',
        cancelRequest: 'Cancel Request',
        confirmed: 'Confirmed',
        pendingApproval: 'Pending Approval',
        rejected: 'Rejected',
        // Admin Panel
        adminPanelTitle: 'Admin Control Panel',
        totalBookings: 'Total Bookings',
        totalUsers: 'Users',
        totalSpaces: 'Spaces',
        pendingBookings: 'Pending Bookings',
        allBookings: 'All Bookings',
        manageSpaces: 'Manage Spaces',
        approve: 'Approve',
        reject: 'Reject',
        addSpace: 'Add New Space',
        // Space Form
        spaceName: 'Space Name',
        spaceTypeLabel: 'Type',
        description: 'Description',
        workingHours: 'Working Hours',
        save: 'Save',
        officeOpt: 'Office',
        meetingOpt: 'Meeting Room',
        labOpt: 'Lab',
        workshopOpt: 'Training Hall',
        workstationOpt: 'Workstation',
        // Login
        loginTitle: 'Workspace Booking System',
        loginSubtitle: 'Welcome, please login to continue',
        fullName: 'Full Name',
        username: 'Username',
        email: 'Email',
        password: 'Password',
        loginAsAdmin: 'Login as Admin',
        loginBtn: 'Login',
        welcome: 'Welcome,',
        adminRole: 'Admin',
        fullNamePh: 'Enter your full name',
        usernamePh: 'Enter your username',
        emailPh: 'Enter your email address',
        passwordPh: 'Enter password (default: admin123)',
        // Toasts & Alerts
        toastBooked: 'Booking request submitted! Awaiting admin approval',
        toastCancelled: 'Booking cancelled successfully',
        toastApproved: 'Booking approved',
        toastRejected: 'Booking rejected',
        toastSpaceSaved: 'Space saved successfully',
        toastSpaceDeleted: 'Space deleted successfully',
        toastLogout: 'Logged out successfully',
        fillRequired: 'Please fill all required fields',
        wrongPassword: 'Incorrect password',
        loginRequired: 'Please login first',
        alreadyBooked: 'This space is currently booked',
        confirmDelete: 'Are you sure you want to delete this space?',
        cannotDelete: 'Cannot delete space with active bookings',
        noResults: 'No matching results found',
        edit: 'Edit',
        delete: 'Delete',
        people: 'people',
        hours: 'hours',
        noAdminPermission: 'You do not have admin privileges',
        confirmCancelBooking: 'Are you sure you want to cancel this booking?',
        confirmRejectBooking: 'Are you sure you want to reject this booking?',
        editSpace: 'Edit Space',
        rowA: 'Row A',
        rowB: 'Row B',
        rowC: 'Row C',
        rowD: 'Row D',
        rowE: 'Row E',
        rowF: 'Row F',
        unknownStatus: 'Unknown'
    }
};

let currentLang = localStorage.getItem('lang') || 'ar';

let currentUser = '';

// Helper: get translation
function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) ?
        translations[currentLang][key] :
        (translations['ar'][key] || key);
}

// Apply language to entire page
function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Static elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t(key) !== key) el.textContent = t(key);
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (t(key) !== key) el.placeholder = t(key);
    });

    // Select options
    document.querySelectorAll('option[data-i18n]').forEach(opt => {
        const key = opt.getAttribute('data-i18n');
        if (t(key) !== key) opt.textContent = t(key);
    });

    // Lang button label
    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'ع';

    // Page title translation
    if (document.body.dataset.page === 'login') {
        document.title = t('loginTitle');
    } else {
        document.title = t('sysTitle');
    }

    // Re-render dynamic content and current UI state
    if (typeof renderSpaces === 'function' && categoriesContainer) renderSpaces();
    if (typeof renderSpacesManagement === 'function') renderSpacesManagement();
    if (typeof renderPendingBookings === 'function') renderPendingBookings();
    if (typeof renderAllBookings === 'function') renderAllBookings();
    if (typeof updateUIForUser === 'function') updateUIForUser();
    if (typeof showMyBookingsList === 'function' && myBookingsModal && myBookingsModal.classList.contains('active')) showMyBookingsList();
    if (spaceModal && spaceModal.classList.contains('active')) {
        const spaceIdValue = document.getElementById('spaceId').value;
        spaceModalTitle.textContent = spaceIdValue ? t('editSpace') : t('addSpace');
    }
}

function setupLangToggle() {
    const btn = document.getElementById('langToggle');
    if (btn) {
        btn.addEventListener('click', () => {
            toggleLanguage();
        });
    }
}

function toggleLanguage() {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
}

window.toggleLanguage = toggleLanguage;
window.applyLanguage = applyLanguage;
window.setupLangToggle = setupLangToggle;

function getCategoryNames() {
    return {
        'offices': { icon: 'fa-building', name: t('catOffices') },
        'meeting-rooms': { icon: 'fa-users', name: t('catMeeting') },
        'labs': { icon: 'fa-flask', name: t('catLabs') },
        'workshop': { icon: 'fa-tools', name: t('catWorkshop') },
        'workstations': { icon: 'fa-desktop', name: t('catWorkstations') }
    };
}

let bookings = JSON.parse(localStorage.getItem('workspaceBookings')) || [];
let currentUserIsAdmin = false;
let selectedSpace = null;
let selectedTimeSlot = null;

const categoriesContainer = document.getElementById('categoriesContainer');
const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const capacityFilter = document.getElementById('capacityFilter');
const locationFilter = document.getElementById('locationFilter');
const availableOnly = document.getElementById('availableOnly');
const resetFilters = document.getElementById('resetFilters');
const bookingModal = document.getElementById('bookingModal');
const myBookingsModal = document.getElementById('myBookingsModal');
const modalTitle = document.getElementById('modalTitle');
const modalSpaceInfo = document.getElementById('modalSpaceInfo');
const bookingDate = document.getElementById('bookingDate');
const startTime = document.getElementById('startTime');
const duration = document.getElementById('duration');
const slotsGrid = document.getElementById('slotsGrid');
const confirmBooking = document.getElementById('confirmBooking');
const cancelBooking = document.getElementById('cancelBooking');
const closeModal = document.getElementById('closeModal');
const successToast = document.getElementById('successToast');
const toastMessage = document.getElementById('toastMessage');
const showMyBookings = document.getElementById('showMyBookings');
const closeMyBookings = document.getElementById('closeMyBookings');
const bookingsList = document.getElementById('bookingsList');

const adminPanelBtn = document.getElementById('adminPanelBtn');
const adminModal = document.getElementById('adminModal');
const closeAdminModal = document.getElementById('closeAdminModal');
const adminBookingsList = document.getElementById('adminBookingsList');
const spacesManagementList = document.getElementById('spacesManagementList');
const addSpaceBtn = document.getElementById('addSpaceBtn');
const spaceModal = document.getElementById('spaceModal');
const closeSpaceModal = document.getElementById('closeSpaceModal');
const saveSpace = document.getElementById('saveSpace');
const cancelSpace = document.getElementById('cancelSpace');
const spaceForm = document.getElementById('spaceForm');
const spaceModalTitle = document.getElementById('spaceModalTitle');

document.addEventListener('DOMContentLoaded', () => {
    loadUserFromStorage();
    setupLangToggle();
    applyLanguage(currentLang);

    const isIndexPage = !!document.getElementById('categoriesContainer');
    const isLoginPage = !!document.getElementById('loginForm');

    if (isIndexPage) {
        renderSpaces();
        setupEventListeners();
        setMinDate();
        updateUIForUser();
    }

    if (isLoginPage) {
        const errorMessage = document.getElementById('errorMessage');
        if (errorMessage) {
            errorMessage.textContent = t('fillRequired');
        }
    }
});

function loadUserFromStorage() {
    const savedUser = localStorage.getItem('workspaceUser');
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        currentUser = userData.fullName || 'موظف';
        currentUserIsAdmin = userData.isAdmin || false;
    } else {
        currentUser = t('visitor');
        currentUserIsAdmin = false;
    }
}

function updateUIForUser() {
    const loginLink = document.getElementById('loginLink');
    const logoutBtn = document.getElementById('logoutBtn');
    const currentUserSpan = document.getElementById('currentUser');
    const savedUser = localStorage.getItem('workspaceUser');

    if (savedUser) {
        const userData = JSON.parse(savedUser);
        currentUser = userData.fullName;
        currentUserIsAdmin = userData.isAdmin || false;
        loginLink.style.display = 'none';
        logoutBtn.style.display = 'flex';

        let userDisplay = userData.fullName;
        if (userData.isAdmin) {
            userDisplay = '<span class="admin-badge"><i class="fas fa-crown"></i> ' + userData.fullName + '</span>';
            adminPanelBtn.style.display = 'flex';
        }
        currentUserSpan.innerHTML = userDisplay;
    } else {
        loginLink.style.display = 'flex';
        logoutBtn.style.display = 'none';
        adminPanelBtn.style.display = 'none';
        currentUser = t('visitor');
        currentUserSpan.textContent = currentUser;
    }
}

function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    bookingDate.setAttribute('min', today);
    bookingDate.value = today;
}

function getSpaceStatus(spaceId) {
    const now = new Date();
    const currentHour = now.getHours();
    const today = now.toISOString().split('T')[0];

    const spaceBookings = bookings.filter(b =>
        b.spaceId === spaceId &&
        b.date === today &&
        b.status === 'confirmed'
    );

    if (spaceBookings.length === 0) {
        return 'available';
    }

    for (const booking of spaceBookings) {
        const startHour = parseInt(booking.startTime.split(':')[0]);
        const endHour = startHour + parseInt(booking.duration);
        if (currentHour >= startHour && currentHour < endHour) {
            return 'booked';
        }
    }
    return 'available';
}

function getSpaceBookings(spaceId, date) {
    return bookings.filter(b =>
        b.spaceId === spaceId &&
        b.date === date &&
        b.status !== 'cancelled'
    );
}

function isTimeSlotAvailable(spaceId, date, startHour, durationVal) {
    const endHour = startHour + parseInt(durationVal);
    const bookingsOnSpace = getSpaceBookings(spaceId, date);

    for (const booking of bookingsOnSpace) {
        const bookingStart = parseInt(booking.startTime.split(':')[0]);
        const bookingEnd = bookingStart + parseInt(booking.duration);

        if ((startHour >= bookingStart && startHour < bookingEnd) ||
            (endHour > bookingStart && endHour <= bookingEnd) ||
            (startHour <= bookingStart && endHour >= bookingEnd)) {
            return false;
        }
    }
    return true;
}

function renderSpaces() {
    const filteredSpaces = getFilteredSpaces();
    const groupedSpaces = groupSpacesByCategory(filteredSpaces);
    categoriesContainer.innerHTML = '';

    if (Object.keys(groupedSpaces).length === 0) {
        categoriesContainer.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><p>' + t('noResults') + '</p></div>';
        return;
    }

    for (const [category, categorySpaces] of Object.entries(groupedSpaces)) {
        const categoryHTML = createCategorySection(category, categorySpaces);
        categoriesContainer.innerHTML += categoryHTML;
    }

    document.querySelectorAll('.space-card').forEach(card => {
        card.addEventListener('click', () => {
            const spaceId = card.dataset.spaceId;
            openBookingModal(spaceId);
        });
    });
}

function groupSpacesByCategory(filteredSpaces) {
    const grouped = {};
    for (const space of filteredSpaces) {
        if (!grouped[space.category]) {
            grouped[space.category] = [];
        }
        grouped[space.category].push(space);
    }
    return grouped;
}

function createCategorySection(category, categorySpaces) {
    const catInfo = getCategoryNames()[category] || { icon: 'fa-folder', name: category };
    const typeIcon = getTypeIcon(category);

    return '<div class="category-section">' +
        '<div class="category-header">' +
        '<i class="fas ' + catInfo.icon + '"></i>' +
        '<h2>' + catInfo.name + '</h2>' +
        '<span class="count">' + categorySpaces.length + '</span>' +
        '</div>' +
        '<div class="spaces-grid">' +
        categorySpaces.map(space => createSpaceCard(space)).join('') +
        '</div></div>';
}

function getTypeIcon(category) {
    switch (category) {
        case 'offices':
            return 'fa-building';
        case 'meeting-rooms':
            return 'fa-users';
        case 'labs':
            return 'fa-flask';
        case 'workshop':
            return 'fa-tools';
        case 'workstations':
            return 'fa-desktop';
        default:
            return 'fa-folder';
    }
}

function createSpaceCard(space) {
    const status = getSpaceStatus(space.id);
    const typeIcon = getTypeIcon(space.category);

    return '<div class="space-card ' + status + '" data-space-id="' + space.id + '">' +
        '<div class="space-card-header">' +
        '<div class="space-icon ' + space.type + '">' +
        '<i class="fas ' + typeIcon + '"></i>' +
        '</div>' +
        '<span class="status-badge ' + status + '">' +
        (status === 'available' ? t('statusAvailable') : t('statusBooked')) +
        '</span>' +
        '</div>' +
        '<h3 class="space-name">' + space.name + '</h3>' +
        '<p class="space-location"><i class="fas fa-map-marker-alt"></i> ' + space.location + '</p>' +
        '<p class="space-time"><i class="fas fa-clock"></i> ' + space.availableTime + '</p>' +
        '<button class="book-btn ' + (status === 'booked' ? 'booked-btn' : '') + '" ' +
        'data-space-id="' + space.id + '" ' +
        (status === 'booked' ? 'disabled' : '') + '>' +
        '<i class="fas ' + (status === 'booked' ? 'fa-lock' : 'fa-calendar-plus') + '"></i> ' +
        (status === 'booked' ? t('statusBooked') : t('bookNow')) +
        '</button></div>';
}

function getFilteredSpaces() {
    const searchTerm = searchInput.value.toLowerCase();
    const typeValue = typeFilter.value;
    const capacityValue = capacityFilter.value;
    const locationValue = locationFilter.value;
    const availableChecked = availableOnly.checked;

    return spaces.filter(space => {
        if (searchTerm && !space.name.toLowerCase().includes(searchTerm) && !space.description.toLowerCase().includes(searchTerm)) {
            return false;
        }
        if (typeValue !== 'all' && space.type !== typeValue) {
            return false;
        }
        if (capacityValue !== 'all') {
            const cap = parseInt(capacityValue);
            if (space.capacity !== cap) {
                if (space.type !== 'workstation' && space.capacity < cap) return false;
                if (space.type === 'workstation' && cap > 1) return false;
            }
        }
        if (locationValue !== 'all') {
            const locationMap = {
                'entrance': 'قريب من المدخل',
                'lab': 'قريب من المختبر',
                'workshop': 'بجانب قاعة التدريب',
                'center': 'وسط المكتب',
                'row-a': 'صف A',
                'row-b': 'صف B',
                'row-c': 'صف C',
                'row-d': 'صف D',
                'row-e': 'صف E',
                'row-f': 'صف F'
            };
            if (space.location !== locationMap[locationValue]) return false;
        }
        if (availableChecked) {
            const status = getSpaceStatus(space.id);
            if (status !== 'available') return false;
        }
        return true;
    });
}

function openBookingModal(spaceId) {
    selectedSpace = spaces.find(s => s.id === spaceId);
    if (!selectedSpace) return;

    const status = getSpaceStatus(spaceId);
    if (status === 'booked') {
        showToast(t('alreadyBooked'));
        return;
    }

    modalTitle.textContent = t('bookSpace');
    modalSpaceInfo.innerHTML = '<h3 class="space-name">' + selectedSpace.name + '</h3>' +
        '<div class="space-details">' +
        '<span><i class="fas ' + getTypeIcon(selectedSpace.category) + '"></i> ' + getTypeName(selectedSpace.type) + '</span>' +
        '<span><i class="fas fa-users"></i> ' + t('capacity') + ': ' + selectedSpace.capacity + ' ' + t('people') + '</span>' +
        '<span><i class="fas fa-map-marker-alt"></i> ' + t('location') + ': ' + selectedSpace.location + '</span></div>';

    generateTimeSlots();
    bookingModal.classList.add('active');
    selectedTimeSlot = null;
}

function getTypeName(type) {
    const types = {
        'office': t('officeOpt'),
        'meeting': t('meetingOpt'),
        'lab': t('labOpt'),
        'workshop': t('workshopOpt'),
        'workstation': t('workstationOpt')
    };
    return types[type] || type;
}

function generateTimeSlots() {
    const date = bookingDate.value;
    const durationValue = duration.value;

    if (!selectedSpace || !date) return;

    const slots = [];
    const startHour = 8;
    const endHour = 20;

    for (let hour = startHour; hour < endHour; hour++) {
        const timeStr = hour.toString().padStart(2, '0') + ':00';
        const available = isTimeSlotAvailable(selectedSpace.id, date, hour, durationValue);
        slots.push({ time: timeStr, available: available });
    }

    slotsGrid.innerHTML = slots.map(slot =>
        '<button class="time-slot ' + (slot.available ? '' : 'disabled') + '" ' +
        'data-time="' + slot.time + '" ' +
        (!slot.available ? 'disabled' : '') + '>' +
        slot.time + '</button>'
    ).join('');

    document.querySelectorAll('.time-slot:not(.disabled)').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedTimeSlot = btn.dataset.time;
            confirmBooking.disabled = !selectedTimeSlot;
        });
    });
}

function showToast(message) {
    toastMessage.textContent = message;
    successToast.classList.add('show');
    setTimeout(() => {
        successToast.classList.remove('show');
    }, 3000);
}

function closeBookingModal() {
    bookingModal.classList.remove('active');
    selectedSpace = null;
    selectedTimeSlot = null;
    confirmBooking.disabled = true;
}

function saveBooking() {
    if (!selectedSpace || !selectedTimeSlot) return;

    const date = bookingDate.value;
    const durationValue = duration.value;

    const booking = {
        id: 'booking-' + Date.now(),
        spaceId: selectedSpace.id,
        spaceName: selectedSpace.name,
        userName: currentUser,
        date: date,
        startTime: selectedTimeSlot,
        duration: durationValue,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    bookings.push(booking);
    localStorage.setItem('workspaceBookings', JSON.stringify(bookings));

    closeBookingModal();
    renderSpaces();
    showToast(t('toastBooked').replace('!', ' ' + selectedSpace.name + '!'));
}

function sendEmailNotification(booking, type) {
    const userData = JSON.parse(localStorage.getItem('workspaceUser'));
    if (!userData || !userData.email) {
        console.log('No email address provided');
        return;
    }

    const email = userData.email;
    let subject = '';
    let body = '';

    if (type === 'confirmation') {
        subject = encodeURIComponent('تأكيد حجز مساحة - نظام حجز المساحات');
        body = encodeURIComponent(
            'مرحباً ' + userData.fullName + '،\n\n' +
            'تم تأكيد حجزك بنجاح!\n\n' +
            'تفاصيل الحجز:\n' +
            '━━━━━━━━━━━━━━━━━━━━\n' +
            'المساحة: ' + booking.spaceName + '\n' +
            'التاريخ: ' + booking.date + '\n' +
            'وقت البداية: ' + booking.startTime + '\n' +
            'المدة: ' + booking.duration + ' ساعة\n' +
            '━━━━━━━━━━━━━━━━━━━━\n\n' +
            'شكراً لاستخدامك نظام حجز المساحات!\n\n' +
            'مع تحيات،\n' +
            'فريق نظام حجز المساحات'
        );
    } else if (type === 'cancellation') {
        subject = encodeURIComponent('إلغاء حجز مساحة - نظام حجز المساحات');
        body = encodeURIComponent(
            'مرحباً ' + userData.fullName + '،\n\n' +
            'تم إلغاء حجزك بنجاح.\n\n' +
            'تفاصيل الحجز الملغى:\n' +
            '━━━━━━━━━━━━━━━━━━━━\n' +
            'المساحة: ' + booking.spaceName + '\n' +
            'التاريخ: ' + booking.date + '\n' +
            'وقت البداية: ' + booking.startTime + '\n' +
            'المدة: ' + booking.duration + ' ساعة\n' +
            '━━━━━━━━━━━━━━━━━━━━\n\n' +
            'نأمل أن نراك مرة أخرى!\n\n' +
            'مع تحيات،\n' +
            'فريق نظام حجز المساحات'
        );
    }

    const mailtoLink = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
    window.location.href = mailtoLink;
}

function setupEventListeners() {
    searchInput.addEventListener('input', renderSpaces);
    typeFilter.addEventListener('change', renderSpaces);
    capacityFilter.addEventListener('change', renderSpaces);
    locationFilter.addEventListener('change', renderSpaces);
    availableOnly.addEventListener('change', renderSpaces);

    resetFilters.addEventListener('click', () => {
        searchInput.value = '';
        typeFilter.value = 'all';
        capacityFilter.value = 'all';
        locationFilter.value = 'all';
        availableOnly.checked = false;
        renderSpaces();
    });

    closeModal.addEventListener('click', closeBookingModal);
    cancelBooking.addEventListener('click', closeBookingModal);
    confirmBooking.addEventListener('click', saveBooking);

    bookingDate.addEventListener('change', generateTimeSlots);
    duration.addEventListener('change', generateTimeSlots);

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) closeBookingModal();
    });

    showMyBookings.addEventListener('click', showMyBookingsList);
    closeMyBookings.addEventListener('click', () => {
        myBookingsModal.classList.remove('active');
    });

    myBookingsModal.addEventListener('click', (e) => {
        if (e.target === myBookingsModal) myBookingsModal.classList.remove('active');
    });

    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('workspaceUser');
        currentUser = t('visitor');
        currentUserIsAdmin = false;
        updateUIForUser();
        showToast(t('toastLogout'));
    });

    if (adminPanelBtn) {
        adminPanelBtn.addEventListener('click', openAdminPanel);
    }
    if (closeAdminModal) {
        closeAdminModal.addEventListener('click', () => {
            adminModal.classList.remove('active');
        });
    }
    if (adminModal) {
        adminModal.addEventListener('click', (e) => {
            if (e.target === adminModal) adminModal.classList.remove('active');
        });
    }

    const adminTabs = document.querySelectorAll('.admin-tab');
    adminTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            adminTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const tabContent = document.querySelectorAll('.admin-tab-content');
            tabContent.forEach(c => c.classList.remove('active'));
            document.getElementById(tab.dataset.tab).classList.add('active');
        });
    });

    if (addSpaceBtn) {
        addSpaceBtn.addEventListener('click', () => {
            spaceModalTitle.textContent = t('addSpace');
            spaceForm.reset();
            document.getElementById('spaceId').value = '';
            spaceModal.classList.add('active');
        });
    }

    if (closeSpaceModal) {
        closeSpaceModal.addEventListener('click', () => {
            spaceModal.classList.remove('active');
        });
    }
    if (cancelSpace) {
        cancelSpace.addEventListener('click', () => {
            spaceModal.classList.remove('active');
        });
    }
    if (spaceModal) {
        spaceModal.addEventListener('click', (e) => {
            if (e.target === spaceModal) spaceModal.classList.remove('active');
        });
    }
    if (saveSpace) {
        saveSpace.addEventListener('click', saveSpaceData);
    }
}

function openAdminPanel() {
    if (!currentUserIsAdmin) {
        showToast(t('noAdminPermission'));
        return;
    }

    updateAdminStats();
    renderPendingBookings();
    renderAllBookings();
    renderSpacesManagement();
    adminModal.classList.add('active');
}

function updateAdminStats() {
    document.getElementById('totalBookings').textContent = bookings.length;

    const uniqueUsers = new Set(bookings.map(b => b.userName));
    document.getElementById('totalUsers').textContent = uniqueUsers.size;

    document.getElementById('totalSpaces').textContent = spaces.length;

    const pendingBookings = bookings.filter(b => b.status === 'pending');
    const pendingCountEl = document.getElementById('pendingCount');
    if (pendingCountEl) {
        pendingCountEl.textContent = pendingBookings.length;
        pendingCountEl.style.display = pendingBookings.length > 0 ? 'inline-flex' : 'none';
    }
}

function renderPendingBookings() {
    const pendingBookings = bookings.filter(b => b.status === 'pending');
    const pendingBookingsList = document.getElementById('pendingBookingsList');

    if (pendingBookings.length === 0) {
        pendingBookingsList.innerHTML = '<div class="no-bookings"><i class="fas fa-check-circle"></i><p>' + t('noBookings') + '</p></div>';
        return;
    }

    pendingBookingsList.innerHTML = pendingBookings.map(booking => {
        const endTime = parseInt(booking.startTime.split(':')[0]) + parseInt(booking.duration);

        return '<div class="booking-item pending" data-booking-id="' + booking.id + '">' +
            '<div class="booking-item-info">' +
            '<h4>' + booking.spaceName + '</h4>' +
            '<p><i class="fas fa-user"></i> ' + booking.userName + '</p>' +
            '<p>' + booking.date + ' | ' + booking.startTime + ' - ' + endTime + ':00</p>' +
            '<p><i class="fas fa-clock"></i> ' + booking.duration + ' ساعة</p>' +
            '<span class="status-badge pending">' + t('statusPending') + '</span>' +
            '</div>' +
            '<div class="booking-item-actions">' +
            '<button class="approve-booking-btn" onclick="approveBooking(\'' + booking.id + '\')">' +
            '<i class="fas fa-check"></i> ' + t('approve') + '</button>' +
            '<button class="reject-booking-btn" onclick="rejectBooking(\'' + booking.id + '\')">' +
            '<i class="fas fa-times"></i> ' + t('reject') + '</button>' +
            '</div></div>';
    }).join('');
}

window.approveBooking = function(bookingId) {
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex !== -1) {
        bookings[bookingIndex].status = 'confirmed';
        bookings[bookingIndex].approvedAt = new Date().toISOString();
        localStorage.setItem('workspaceBookings', JSON.stringify(bookings));

        sendAdminNotification(bookings[bookingIndex], 'approved');

        renderPendingBookings();
        renderAllBookings();
        updateAdminStats();
        renderSpaces();
        showToast(t('toastApproved'));
    }
};

window.rejectBooking = function(bookingId) {
    if (!confirm(t('confirmRejectBooking'))) return;

    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex !== -1) {
        bookings[bookingIndex].status = 'rejected';
        bookings[bookingIndex].rejectedAt = new Date().toISOString();
        localStorage.setItem('workspaceBookings', JSON.stringify(bookings));

        sendAdminNotification(bookings[bookingIndex], 'rejected');

        renderPendingBookings();
        renderAllBookings();
        updateAdminStats();
        renderSpaces();
        showToast(t('toastRejected'));
    }
};

function sendAdminNotification(booking, type) {
    const allUsers = JSON.parse(localStorage.getItem('workspaceUsers')) || [];
    const bookingUser = allUsers.find(u => u.fullName === booking.userName);

    if (!bookingUser || !bookingUser.email) {
        console.log('User email not found for notification');
        return;
    }

    const email = bookingUser.email;
    let subject = '';
    let body = '';

    if (type === 'approved') {
        subject = encodeURIComponent('تأكيد حجز مساحة - نظام حجز المساحات');
        body = encodeURIComponent(
            'مرحباً ' + bookingUser.fullName + '،\n\n' +
            'نعلمك بأن طلب حجزك قد تم تأكيده من قبل المسؤول!\n\n' +
            'تفاصيل الحجز:\n' +
            '━━━━━━━━━━━━━━━━━━━━\n' +
            'المساحة: ' + booking.spaceName + '\n' +
            'التاريخ: ' + booking.date + '\n' +
            'وقت البداية: ' + booking.startTime + '\n' +
            'المدة: ' + booking.duration + ' ساعة\n' +
            '━━━━━━━━━━━━━━━━━━━━\n\n' +
            'شكراً لاستخدامك نظام حجز المساحات!\n\n' +
            'مع تحيات،\n' +
            'فريق نظام حجز المساحات'
        );
    } else if (type === 'rejected') {
        subject = encodeURIComponent('رفض حجز مساحة - نظام حجز المساحات');
        body = encodeURIComponent(
            'مرحباً ' + bookingUser.fullName + '،\n\n' +
            'نأسف لإعلامك بأن طلب حجزك قد تم رفضه من قبل المسؤول.\n\n' +
            'تفاصيل الحجز المرفوض:\n' +
            '━━━━━━━━━━━━━━━━━━━━\n' +
            'المساحة: ' + booking.spaceName + '\n' +
            'التاريخ: ' + booking.date + '\n' +
            'وقت البداية: ' + booking.startTime + '\n' +
            'المدة: ' + booking.duration + ' ساعة\n' +
            '━━━━━━━━━━━━━━━━━━━━\n\n' +
            'نأمل أن نراك مرة أخرى!\n\n' +
            'مع تحيات،\n' +
            'فريق نظام حجز المساحات'
        );
    }

    const mailtoLink = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
    window.location.href = mailtoLink;
}

function renderAllBookings() {
    if (bookings.length === 0) {
        adminBookingsList.innerHTML = '<div class="no-bookings"><i class="fas fa-calendar-times"></i><p>' + t('noBookings') + '</p></div>';
        return;
    }

    adminBookingsList.innerHTML = bookings.map(booking => {
        const endTime = parseInt(booking.startTime.split(':')[0]) + parseInt(booking.duration);

        let statusBadge = '';
        let statusClass = '';

        switch (booking.status) {
            case 'confirmed':
                statusBadge = t('confirmed');
                statusClass = 'confirmed';
                break;
            case 'cancelled':
            case 'rejected':
                statusBadge = t('rejected');
                statusClass = 'cancelled';
                break;
            case 'pending':
                statusBadge = t('statusPending');
                statusClass = 'pending';
                break;
            default:
                statusBadge = booking.status || t('unknownStatus');
        }

        return '<div class="booking-item ' + statusClass + '" data-booking-id="' + booking.id + '">' +
            '<div class="booking-item-info">' +
            '<h4>' + booking.spaceName + '</h4>' +
            '<p><i class="fas fa-user"></i> ' + booking.userName + '</p>' +
            '<p>' + booking.date + ' | ' + booking.startTime + ' - ' + endTime + ':00</p>' +
            '<p><i class="fas fa-clock"></i> ' + booking.duration + ' ' + t('hours') + '</p>' +
            '<span class="status-badge ' + statusClass + '">' + statusBadge + '</span>' +
            '</div>' +
            '<div class="booking-item-actions">' +
            '<button class="cancel-booking-btn" onclick="adminCancelBooking(\'' + booking.id + '\')">' +
            '<i class="fas fa-trash"></i> ' + t('cancel') + '</button>' +
            '</div></div>';
    }).join('');
}

window.adminCancelBooking = function(bookingId) {
    if (!confirm(t('confirmCancelBooking'))) return;

    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex !== -1) {
        bookings[bookingIndex].status = 'cancelled';
        localStorage.setItem('workspaceBookings', JSON.stringify(bookings));
        renderAllBookings();
        updateAdminStats();
        renderSpaces();
        showToast(t('toastCancelled'));
    }
};

function renderSpacesManagement() {
    spacesManagementList.innerHTML = spaces.map(space =>
        '<div class="booking-item" data-space-id="' + space.id + '">' +
        '<div class="booking-item-info">' +
        '<h4>' + space.name + '</h4>' +
        '<p><i class="fas ' + getTypeIcon(space.category) + '"></i> ' + getTypeName(space.type) + '</p>' +
        '<p><i class="fas fa-users"></i> ' + t('capacity') + ': ' + space.capacity + ' ' + t('people') + '</p>' +
        '<p><i class="fas fa-map-marker-alt"></i> ' + t('location') + ': ' + space.location + '</p>' +
        '</div>' +
        '<div class="booking-item-actions">' +
        '<button class="edit-space-btn" onclick="editSpace(\'' + space.id + '\')">' +
        '<i class="fas fa-edit"></i> ' + t('edit') + '</button>' +
        '<button class="delete-space-btn" onclick="deleteSpace(\'' + space.id + '\')">' +
        '<i class="fas fa-trash"></i> ' + t('delete') + '</button>' +
        '</div></div>'
    ).join('');
}

function saveSpaceData() {
    const spaceId = document.getElementById('spaceId').value;
    const name = document.getElementById('spaceName').value;
    const type = document.getElementById('spaceType').value;
    const capacity = parseInt(document.getElementById('spaceCapacity').value);
    const location = document.getElementById('spaceLocation').value;
    const description = document.getElementById('spaceDescription').value;
    const availableTime = document.getElementById('spaceAvailableTime').value;

    if (!name) {
        showToast(t('fillRequired'));
        return;
    }

    const categoryMap = {
        'office': 'offices',
        'meeting': 'meeting-rooms',
        'lab': 'labs',
        'workshop': 'workshop',
        'workstation': 'workstations'
    };

    const iconMap = {
        'office': 'fa-building',
        'meeting': 'fa-users',
        'lab': 'fa-flask',
        'workshop': 'fa-tools',
        'workstation': 'fa-desktop'
    };

    if (spaceId) {
        const spaceIndex = spaces.findIndex(s => s.id === spaceId);
        if (spaceIndex !== -1) {
            spaces[spaceIndex] = {
                ...spaces[spaceIndex],
                name: name,
                type: type,
                category: categoryMap[type],
                capacity: capacity,
                location: location,
                description: description,
                availableTime: availableTime,
                icon: iconMap[type]
            };
        }
    } else {
        const newSpace = {
            id: 'space-' + Date.now(),
            name: name,
            type: type,
            category: categoryMap[type],
            capacity: capacity,
            location: location,
            description: description,
            availableTime: availableTime,
            icon: iconMap[type]
        };
        spaces.push(newSpace);
    }

    localStorage.setItem('workspaceSpaces', JSON.stringify(spaces));

    spaceModal.classList.remove('active');
    renderSpacesManagement();
    renderSpaces();
    updateAdminStats();
    showToast(spaceId ? t('toastSpaceSaved') : t('toastSpaceSaved'));
}

window.editSpace = function(spaceId) {
    const space = spaces.find(s => s.id === spaceId);
    if (!space) return;

    spaceModalTitle.textContent = t('editSpace');
    document.getElementById('spaceId').value = space.id;
    document.getElementById('spaceName').value = space.name;
    document.getElementById('spaceType').value = space.type;
    document.getElementById('spaceCapacity').value = space.capacity;
    document.getElementById('spaceLocation').value = space.location;
    document.getElementById('spaceDescription').value = space.description || '';
    document.getElementById('spaceAvailableTime').value = space.availableTime || '08:00 - 20:00';

    spaceModal.classList.add('active');
};

window.deleteSpace = function(spaceId) {
    if (!confirm(t('confirmDelete'))) return;

    const activeBookings = bookings.filter(b => b.spaceId === spaceId && b.status !== 'cancelled');
    if (activeBookings.length > 0) {
        showToast(t('cannotDelete'));
        return;
    }

    spaces = spaces.filter(s => s.id !== spaceId);
    localStorage.setItem('workspaceSpaces', JSON.stringify(spaces));

    renderSpacesManagement();
    renderSpaces();
    updateAdminStats();
    showToast(t('toastSpaceDeleted'));
};

function showMyBookingsList() {
    const userBookings = bookings.filter(b =>
        b.userName === currentUser &&
        b.status !== 'cancelled'
    );

    if (userBookings.length === 0) {
        bookingsList.innerHTML = '<div class="no-bookings"><i class="fas fa-calendar-times"></i><p>' + t('noBookings') + '</p></div>';
    } else {
        bookingsList.innerHTML = userBookings.map(booking => {
            const endTime = parseInt(booking.startTime.split(':')[0]) + parseInt(booking.duration);

            let statusBadge = '';
            let statusClass = '';

            switch (booking.status) {
                case 'confirmed':
                    statusBadge = t('confirmed');
                    statusClass = 'confirmed';
                    break;
                case 'rejected':
                    statusBadge = t('rejected');
                    statusClass = 'rejected';
                    break;
                case 'pending':
                    statusBadge = t('pendingApproval');
                    statusClass = 'pending';
                    break;
            }

            return '<div class="booking-item" data-booking-id="' + booking.id + '">' +
                '<div class="booking-item-info">' +
                '<h4>' + booking.spaceName + '</h4>' +
                '<p>' + booking.date + ' | ' + booking.startTime + ' - ' + endTime + ':00</p>' +
                '<p><i class="fas fa-clock"></i> ' + booking.duration + ' ' + t('hours') + '</p>' +
                (statusBadge ? '<span class="status-badge ' + statusClass + '">' + statusBadge + '</span>' : '') +
                '</div>' +
                '<div class="booking-item-actions">' +
                (booking.status === 'pending' ? '<button class="cancel-booking-btn" onclick="cancelBookingById(\'' + booking.id + '\')">' + t('cancelRequest') + '</button>' : '') +
                '</div></div>';
        }).join('');
    }

    myBookingsModal.classList.add('active');
}

window.cancelBookingById = function(bookingId) {
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex !== -1) {
        const cancelledBooking = bookings[bookingIndex];
        bookings[bookingIndex].status = 'cancelled';
        localStorage.setItem('workspaceBookings', JSON.stringify(bookings));

        sendEmailNotification(cancelledBooking, 'cancellation');

        showMyBookingsList();
        renderSpaces();
        showToast(t('toastCancelled'));
    }
};

setInterval(() => {
    renderSpaces();
}, 60000);