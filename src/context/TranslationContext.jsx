import { createContext, useContext, useMemo, useState } from "react";

const translations = {
  en: {
    language: "Language",
    workspace: "WORKSPACE",
    business: "BUSINESS",
    insights: "INSIGHTS",
    dashboard: "Dashboard",
    "nav.Dashboard": "Dashboard",
    "nav.Sales orders": "Sales orders",
    "nav.Inventory": "Inventory",
    "nav.Customers": "Customers",
    "nav.Finance": "Finance",
    "nav.Reports": "Reports",
    "nav.Analytics": "Analytics",
    "page.Dashboard": "Dashboard",
    "page.Sales orders": "Sales orders",
    "page.Inventory": "Inventory",
    "page.Customers": "Customers",
    "page.Finance": "Finance",
    "page.Reports": "Reports",
    "page.Analytics": "Analytics",
    "searchWorkspace": "Search anything...",
    "greeting": "Good morning, Alex",
    "dashboardDescription": "Here’s what’s happening across your business today.",
    "createOrder": "Create sales order",
    "totalRevenue": "Total revenue",
    "salesOrders": "Sales orders",
    "activeCustomers": "Active customers",
    "lowStockItems": "Low stock items",
    "uploadDocument": "Upload document",
    "documentHint": "PDF, DOC, DOCX, TXT, or CSV · up to 10 MB",
    "noDocuments": "No documents selected.",
    "documentTooLarge": "Each document must be 10 MB or smaller.",
    "unsupportedDocument": "Choose a PDF, DOC, DOCX, TXT, or CSV document.",
  },
  es: {
    language: "Idioma",
    workspace: "ESPACIO DE TRABAJO",
    business: "NEGOCIO",
    insights: "ANÁLISIS",
    dashboard: "Panel",
    "nav.Dashboard": "Panel",
    "nav.Sales orders": "Pedidos de venta",
    "nav.Inventory": "Inventario",
    "nav.Customers": "Clientes",
    "nav.Finance": "Finanzas",
    "nav.Reports": "Informes",
    "nav.Analytics": "Analítica",
    "page.Dashboard": "Panel",
    "page.Sales orders": "Pedidos de venta",
    "page.Inventory": "Inventario",
    "page.Customers": "Clientes",
    "page.Finance": "Finanzas",
    "page.Reports": "Informes",
    "page.Analytics": "Analítica",
    "searchWorkspace": "Buscar en el espacio de trabajo...",
    "greeting": "Buenos días, Alex",
    "dashboardDescription": "Esto es lo que ocurre hoy en tu negocio.",
    "createOrder": "Crear pedido de venta",
    "totalRevenue": "Ingresos totales",
    "salesOrders": "Pedidos de venta",
    "activeCustomers": "Clientes activos",
    "lowStockItems": "Productos con pocas existencias",
    "uploadDocument": "Subir documento",
    "documentHint": "PDF, DOC, DOCX, TXT o CSV · hasta 10 MB",
    "noDocuments": "No hay documentos seleccionados.",
    "documentTooLarge": "Cada documento debe tener 10 MB o menos.",
    "unsupportedDocument": "Elige un documento PDF, DOC, DOCX, TXT o CSV.",
  },
};

const TranslationContext = createContext(null);

function getStoredLanguage() {
  const savedLanguage = window.localStorage.getItem("northstar-language");
  return savedLanguage === "es" ? "es" : "en";
}

export function TranslationProvider({ children }) {
  const [language, setLanguage] = useState(getStoredLanguage);
  const value = useMemo(() => ({
    language,
    changeLanguage(nextLanguage) {
      if (Object.hasOwn(translations, nextLanguage)) setLanguage(nextLanguage);
    },
    t(key) {
      return translations[language][key] ?? key;
    },
  }), [language]);

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) throw new Error("useTranslation must be used within a TranslationProvider.");
  return context;
}
