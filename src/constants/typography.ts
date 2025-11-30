// Typography System for Bare Roots
// Uses Lora (serif) for headings and Nunito (sans-serif) for body

export const FONTS = {
  // Heading fonts - elegant serif
  heading: {
    regular: 'Lora_400Regular',
    medium: 'Lora_500Medium',
    semiBold: 'Lora_600SemiBold',
    bold: 'Lora_700Bold',
  },
  // Body fonts - clean sans-serif
  body: {
    regular: 'Nunito_400Regular',
    medium: 'Nunito_500Medium',
    semiBold: 'Nunito_600SemiBold',
    bold: 'Nunito_700Bold',
    extraBold: 'Nunito_800ExtraBold',
  },
};

export const TYPOGRAPHY = {
  // Headings
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontFamily: FONTS.heading.bold,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontFamily: FONTS.heading.semiBold,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontFamily: FONTS.heading.semiBold,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontFamily: FONTS.heading.medium,
  },
  
  // Body text
  body1: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FONTS.body.regular,
  },
  body2: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: FONTS.body.regular,
  },
  
  // Utility
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: FONTS.body.regular,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: FONTS.body.medium,
  },
  button: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FONTS.body.semiBold,
  },
  buttonSm: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: FONTS.body.semiBold,
  },
};

// Font weight mapping
export const FONT_WEIGHTS = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
};

