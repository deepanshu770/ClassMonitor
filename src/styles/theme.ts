import {StyleSheet} from 'react-native-unistyles';

// lightTheme.js
const lightTheme = {
  colors: {
    // Primary & Accent Blues
    primaryBlue: '#2563EB', // blue-600
    accentBlue: '#1D4ED8', // blue-700

    // Action Colors
    actionGreen: '#16A34A', // green-600
    actionPurple: '#7C3AED', // purple-600
    actionRed: '#DC2626', // red-600
    actionYellow: '#F59E0B', // yellow-500

    // Neutral Colors
    background: '#F9FAFB', // gray-50
    cardBackground: '#FFFFFF', // white
    listItemBackground: '#F3F4F6', // gray-100
    borderColor: '#E5E7EB', // gray-200

    // Text Colors
    textColorMain: '#374151', // gray-700
    textColorStrong: '#1F2937', // gray-900
    textColorSubtle: '#6B7280', // gray-500
  },
  components: {
    button: {
      base: {
        fontWeight: '600', // font-semibold
        paddingVertical: 8, // py-2
        paddingHorizontal: 16, // px-4
        borderRadius: 8, // rounded-lg
        // Shadow-md equivalent for React Native
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5, // Android shadow
      },
      primary: {
        backgroundColor: '#2563EB', // blue-600
        color: '#FFFFFF', // text-white
      },
      secondary: {
        backgroundColor: '#E5E7EB', // gray-200
        color: '#374151', // gray-700
      },
      success: {
        backgroundColor: '#16A34A', // green-600
        color: '#FFFFFF', // text-white
      },
      danger: {
        backgroundColor: '#DC2626', // red-600
        color: '#FFFFFF', // text-white
      },
      warning: {
        backgroundColor: '#F59E0B', // yellow-500
        color: '#FFFFFF', // text-white
      },
      small: {
        paddingVertical: 4, // py-1
        paddingHorizontal: 12, // px-3
        borderRadius: 6, // rounded-md (slightly smaller than lg)
        fontSize: 10, // text-xs
        // Shadow-sm equivalent for React Native
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2, // Android shadow
      },
    },
    input: {
      base: {
        borderWidth: 1,
        borderRadius: 8, // rounded-lg
        width: '100%', // w-full
        paddingVertical: 8, // py-2
        paddingHorizontal: 12, // px-3
        // Shadow (approximate 'shadow' from Tailwind)
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.1,
        shadowRadius: 1.0,
        elevation: 1,
      },
      default: {
        color: '#374151', // text-gray-700
        borderColor: '#E5E7EB', // border-gray-200
        backgroundColor: '#FFFFFF', // bg-white
      },
    },
    card: {
      base: {
        padding: 24, // p-6
        borderRadius: 12, // rounded-xl
        borderWidth: 1, // border
        // Shadow-lg equivalent for React Native
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8, // Android shadow
        backgroundColor: '#FFFFFF', // bg-white
        borderColor: '#E5E7EB', // border-gray-200
      },
    },
  },
};

// darkTheme.js
const darkTheme = {
  colors: {
    // Primary & Accent Blues
    primaryBlue: '#3B82F6', // blue-500
    accentBlue: '#60A5FA', // blue-400

    // Action Colors
    actionGreen: '#22C55E', // green-500
    actionPurple: '#A855F7', // purple-500
    actionRed: '#EF4444', // red-500
    actionYellow: '#FACC15', // yellow-400

    // Neutral Colors
    background: '#111827', // gray-900
    cardBackground: '#1F2937', // gray-800
    listItemBackground: '#374151', // gray-700
    borderColor: '#4B5563', // gray-600

    // Text Colors
    textColorMain: '#D1D5DB', // gray-300
    textColorStrong: '#F9FAFB', // gray-50
    textColorSubtle: '#9CA3AF', // gray-400
  },
  components: {
    button: {
      base: {
        fontWeight: '600',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
      },
      primary: {
        backgroundColor: '#3B82F6', // blue-500
        color: '#FFFFFF',
      },
      secondary: {
        backgroundColor: '#374151', // gray-700
        color: '#D1D5DB', // gray-300
      },
      success: {
        backgroundColor: '#22C55E', // green-500
        color: '#FFFFFF',
      },
      danger: {
        backgroundColor: '#EF4444', // red-500
        color: '#FFFFFF',
      },
      warning: {
        backgroundColor: '#FACC15', // yellow-400
        color: '#FFFFFF',
      },
      small: {
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 6,
        fontSize: 10,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
      },
    },
    input: {
      base: {
        borderWidth: 1,
        borderRadius: 8,
        width: '100%',
        paddingVertical: 8,
        paddingHorizontal: 12,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.1,
        shadowRadius: 1.0,
        elevation: 1,
      },
      default: {
        color: '#D1D5DB', // text-gray-300
        borderColor: '#4B5563', // border-gray-600
        backgroundColor: '#1F2937', // bg-gray-800
      },
    },
    card: {
      base: {
        padding: 24,
        borderRadius: 12,
        borderWidth: 1,
        shadowColor: '#fff',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
        backgroundColor: '#1F2937', // bg-gray-800
        borderColor: '#4B5563', // border-gray-600
      },
    },
  },
};

export const appTheme = {
  light: lightTheme,
  dark: darkTheme,
};
export type AppThemes = typeof appTheme;

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  themes: appTheme,
  settings: {
    adaptiveThemes: true,
  },
});
