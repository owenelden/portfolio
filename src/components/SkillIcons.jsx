// Crisp inline SVG app logos & analytical icons for the Skill Constellation (zero external network dependency)

export default function SkillIcon({ id }) {
  switch (id) {
    case 'sql':
      return (
        <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="7.5" rx="10" ry="3.8" fill="#3B97FF" fillOpacity="0.22" stroke="#53A8FF" strokeWidth="1.9" />
          <path d="M6 7.5V16C6 18.1 10.5 19.8 16 19.8C21.5 19.8 26 18.1 26 16V7.5" stroke="#53A8FF" strokeWidth="1.9" />
          <path d="M6 16V24.2C6 26.3 10.5 28 16 28C21.5 28 26 26.3 26 24.2V16" stroke="#53A8FF" strokeWidth="1.9" />
          <text x="16" y="16.2" textAnchor="middle" fill="currentColor" fontSize="6.8" fontWeight="800" fontFamily="Consolas, monospace">SQL</text>
        </svg>
      );

    case 'postgres':
      // Iconic PostgreSQL blue elephant mark
      return (
        <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
          <path
            d="M22.2 6.8C20.2 5.4 17.7 5.5 16 6.4C14.3 5.5 11.7 5.4 9.8 6.8C7.1 8.8 6.8 13.1 8.4 16.5C9.5 18.8 11.6 19.8 13.1 19.6V23.4C13.1 25.4 14.4 26.8 16.2 26.8C17.8 26.8 18.9 25.7 19.1 24.2"
            stroke="#5CA4E6"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22.2 6.8C24.9 8.8 25.2 13.2 23.6 16.6C22.7 18.5 21.1 19.5 19.6 19.6C18.3 19.7 17.5 18.8 17.5 17.5V14.2"
            stroke="#336791"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M13.1 14.4C13.1 12.1 14.5 10.6 16.4 10.6C18.3 10.6 19.5 12 19.5 14.4V20.5C19.5 22.8 20.6 24.1 22.1 24.1C23.1 24.1 23.8 23.4 23.8 22.4"
            stroke="#7FC0FF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="13.2" cy="12.6" r="1.2" fill="currentColor" />
          <circle cx="19.6" cy="12.6" r="1.2" fill="currentColor" />
        </svg>
      );

    case 'powerbi':
      // Authentic Microsoft Power BI 3 stepped gold bars
      return (
        <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
          <rect x="18.2" y="5" width="7.2" height="22" rx="1.8" fill="#E6AD10" />
          <rect x="12.4" y="10.5" width="7.2" height="16.5" rx="1.8" fill="#F2C811" />
          <rect x="6.6" y="16" width="7.2" height="11" rx="1.8" fill="#F9E589" />
        </svg>
      );

    case 'looker':
      // Authentic Google Looker Studio 3 interlocking lens rings
      return (
        <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
          <circle cx="18.2" cy="18.5" r="7.2" stroke="#4285F4" strokeWidth="2.7" />
          <circle cx="13.2" cy="11" r="4.2" stroke="#669DF6" strokeWidth="2.4" />
          <circle cx="9.2" cy="17.2" r="2.7" stroke="#AECBFA" strokeWidth="2.2" />
          <circle cx="17.2" cy="6.4" r="1.7" fill="#669DF6" />
        </svg>
      );

    case 'excel':
      // Authentic Microsoft Excel green workbook + X emblem
      return (
        <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
          <rect x="11" y="5.5" width="15.5" height="21" rx="2.4" fill="#185C37" />
          <rect x="18.5" y="5.5" width="8" height="7" rx="1.2" fill="#33C481" />
          <rect x="18.5" y="12.5" width="8" height="7" fill="#21A366" />
          <rect x="18.5" y="19.5" width="8" height="7" rx="1.2" fill="#107C41" />
          <rect x="5" y="9.5" width="13.5" height="13.5" rx="2.2" fill="#217346" />
          <path d="M9.1 13.1L14.4 19.4M14.4 13.1L9.1 19.4" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'sheets':
      // Authentic Google Sheets green document + spreadsheet grid
      return (
        <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
          <path
            d="M8.5 5H18.5L24.5 11V25C24.5 26.4 23.4 27.5 22 27.5H8.5C7.1 27.5 6 26.4 6 25V7.5C6 6.1 7.1 5 8.5 5Z"
            fill="#0F9D58"
          />
          <path d="M18.5 5V11H24.5L18.5 5Z" fill="#87CEAC" />
          <rect x="9.5" y="14.5" width="11.5" height="8.5" rx="0.8" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M9.5 18.8H21M14.4 14.5V23" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case 'cte':
      return (
        <svg viewBox="0 0 32 32" width="36" height="36" fill="none" aria-hidden="true">
          <rect x="5" y="6" width="22" height="6" rx="1.8" stroke="#60B2FF" strokeWidth="1.9" />
          <rect x="8.5" y="14.5" width="18.5" height="5.5" rx="1.6" stroke="#92CCFF" strokeWidth="1.8" />
          <rect x="12" y="22.5" width="15" height="4.5" rx="1.4" fill="#3B97FF" />
          <path d="M7.5 12V17.2H8.5M10.5 20V24.8H12" stroke="#60B2FF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'schema':
      return (
        <svg viewBox="0 0 32 32" width="36" height="36" fill="none" aria-hidden="true">
          <rect x="4.5" y="6" width="9.5" height="7" rx="1.8" stroke="#60B2FF" strokeWidth="1.9" />
          <rect x="18" y="6" width="9.5" height="7" rx="1.8" stroke="#92CCFF" strokeWidth="1.9" />
          <rect x="11.2" y="20" width="9.6" height="7" rx="1.8" fill="#3B97FF" fillOpacity="0.25" stroke="#60B2FF" strokeWidth="1.9" />
          <path d="M14 9.5H18M9.2 13V16.5H16V20M22.8 13V16.5H16" stroke="#7CC0FF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'cleaning':
      return (
        <svg viewBox="0 0 32 32" width="36" height="36" fill="none" aria-hidden="true">
          <path
            d="M5.5 7.5H26.5L18.5 16.8V24L13.5 26.2V16.8L5.5 7.5Z"
            stroke="#59B4FF"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M21 21.5L23.2 23.7L27.2 19.2" stroke="#4ADE80" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'funnel':
      return (
        <svg viewBox="0 0 32 32" width="36" height="36" fill="none" aria-hidden="true">
          <path d="M6 8H26L23 13H9L6 8Z" fill="#3B97FF" fillOpacity="0.88" />
          <path d="M9.5 15.5H22.5L20 20H12L9.5 15.5Z" fill="#68B5FF" fillOpacity="0.72" />
          <path d="M12.5 22.5H19.5L18 26.5H14L12.5 22.5Z" fill="#A6D5FF" />
        </svg>
      );

    case 'abtest':
      return (
        <svg viewBox="0 0 32 32" width="36" height="36" fill="none" aria-hidden="true">
          <rect x="4.5" y="7" width="9.5" height="18" rx="2.2" stroke="#7CC0FF" strokeWidth="1.9" />
          <rect x="18" y="7" width="9.5" height="18" rx="2.2" fill="#3B97FF" fillOpacity="0.22" stroke="#3B97FF" strokeWidth="1.9" />
          <text x="9.2" y="18.6" textAnchor="middle" fill="currentColor" fontSize="8.5" fontWeight="800" fontFamily="Segoe UI, sans-serif">A</text>
          <text x="22.8" y="18.6" textAnchor="middle" fill="#3B97FF" fontSize="8.5" fontWeight="800" fontFamily="Segoe UI, sans-serif">B</text>
        </svg>
      );

    case 'viz':
    default:
      return (
        <svg viewBox="0 0 32 32" width="36" height="36" fill="none" aria-hidden="true">
          <path d="M5.5 25.5H26.5" stroke="#7890A8" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="7.5" y="17.5" width="4" height="8" rx="1.2" fill="#5D748E" />
          <rect x="14" y="12.5" width="4" height="13" rx="1.2" fill="#7D96B2" />
          <rect x="20.5" y="7" width="4" height="18.5" rx="1.2" fill="#3B97FF" />
        </svg>
      );
  }
}
