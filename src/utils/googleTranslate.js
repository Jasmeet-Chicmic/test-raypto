export const LANGUAGES = [
 {code: "en", label: "English", nativeLabel: "English"},
 {code: "fr", label: "French", nativeLabel: "French"},
 {code: "id", label: "Indonesian", nativeLabel: "Indonesian"},
 //  {code: "es", label: "Spanish", nativeLabel: "Español"},
 //  {code: "de", label: "German", nativeLabel: "Deutsch"},
 //  {code: "it", label: "Italian", nativeLabel: "Italiano"},
 //  {code: "pt", label: "Portuguese", nativeLabel: "Português"},
 //  {code: "ru", label: "Russian", nativeLabel: "Русский"},
 //  {code: "ja", label: "Japanese", nativeLabel: "日本語"},
 //  {code: "ko", label: "Korean", nativeLabel: "한국어"},
 //  {code: "zh-CN", label: "Chinese", nativeLabel: "简体中文"},
];

export const changeLanguage = (languageCode) => {
 const select = document.querySelector(".goog-te-combo");
 if (select) {
  console.log("language changing", languageCode);

  select.value = languageCode;
  select.dispatchEvent(new Event("change"));
 }
 localStorage.setItem("language", languageCode);
};

export const getCurrentLanguage = () => {
 return localStorage.getItem("language") || "en";
};
