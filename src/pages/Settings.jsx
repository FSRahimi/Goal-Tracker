import { useState } from "react";

function Settings() {
  const [lang, setLang] = useState("en");

  const changeLang = () => {
    const newLang = lang === "en" ? "fa" : "en";
    setLang(newLang);

    document.body.dir = newLang === "fa" ? "rtl" : "ltr";
  };

  return (
    <div>
      <button onClick={changeLang}>Change Language</button>
    </div>
  );
}

export default Settings;
