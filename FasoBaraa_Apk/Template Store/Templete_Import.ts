export const CV_Store = [
    {
        nom: 'ProfessionalBlue',
        adress: () => import("./Cv_Template/ProfessionalBlue"),
    },
    {
        nom: 'ModernDark',
        adress: () => import("./Cv_Template/ModernDark"),
    },
    {
        nom: 'InteractiveComplete',
        adress: () => import("./Cv_Template/InteractiveComplete"),
    },
    {
        nom: 'TerminalDev',
        adress: () => import("./Cv_Template/TerminalDev"),
    },
    {
        nom: 'ProfileCard',
        adress: () => import("./Cv_Template/ProfileCard"),
    },
    {
        nom: 'GradientPro',
        adress: () => import("./Cv_Template/GradientPro"),
    },
    {
        nom: 'HealthcarePro',
        adress: () => import("./Cv_Template/HealthcarePro"),
    },
    {
        nom: 'SimpleClassic',
        adress: () => import("./Cv_Template/SimpleClassic"),
    },
    {
        nom: 'ModernRed',
        adress: () => import("./Cv_Template/ModernRed"),
    },
    {
        nom: 'ModernPurple',
        adress: () => import("./Cv_Template/ModernPurple"),
    },
    {
        nom: 'PremiumDark',
        adress: () => import("./Cv_Template/PremiumDark"),
    }
]


export const Email_Templates = [
    {
        nom: 'Mail_1',
        adress: () => import("./Email_Templates/Mail_1"),
    },
    {
        nom: 'Mail_2',
        adress: () => import("./Email_Templates/Mail_2"),
    }
]


export const Lettre_Store = [
    {
        nom: 'Lettre_1',
        adress: () => import("./Lettre_Template/Lettre_1"),
    },
    {
        nom: 'Lettre_2',
        adress: () => import("./Lettre_Template/Lettre_2"),
    },
    {
        nom: 'Lettre_3',
        adress: () => import("./Lettre_Template/Lettre_3"),
    }
]
