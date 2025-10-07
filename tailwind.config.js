// tailwind.config.js
export const content = ['./index.html', './src/**/*.{js,ts,jsx,tsx}'];
export const theme = {
    extend: {
        borderRadius: {
            // custom name: value
            'custom': '1.3rem',
            'xl-2': '2.5rem',
            'btn': '9999px', // pill-style button
        },
        
    },
};
export const plugins = [];
                         