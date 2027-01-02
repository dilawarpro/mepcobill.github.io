const billForm = document.querySelector("#bill-form");
const billInput = document.querySelector("#billInput");
const referenceCount = document.querySelector("#reference-count");
const validationText = document.querySelector("#validationText");
const accountModeToggle = document.querySelector("#accountModeToggle");
const referenceModeButton = document.querySelector("#refCard");
const customerModeButton = document.querySelector("#custCard");
const rememberCheckbox = document.querySelector("#saveDetails");
const rememberNote = document.querySelector("#rememberNote");
const savedBillHistory = document.querySelector("#savedBillHistory");
const savedBillsTitle = document.querySelector("#savedBillsTitle");
const savedBillList = document.querySelector("#savedBillList");
const savedBillTemplate = document.querySelector("#savedBillTemplate");
const clearSavedBillsButton = document.querySelector("#clearSavedBills");
const resetButton = document.querySelector("#resetBtn");
const checkButton = document.querySelector("#checkBtn");
const formArea = document.querySelector("#formArea");
const spinnerBox = document.querySelector("#spinnerBox");
const loadingText = document.querySelector("#loadingText");
const successBox = document.querySelector("#successBox");
const successHeading = document.querySelector("#successHeading");
const resultNumberLabel = document.querySelector("#resultNumberLabel");
const resultNumber = document.querySelector("#resultNumber");
const successDescription = document.querySelector("#successDescription");
const viewBillLink = document.querySelector("#viewBillLink");
const downloadBillLink = document.querySelector("#downloadBillLink");
const checkAnotherButton = document.querySelector("#checkAnotherBtn");
const englishButton = document.querySelector("#englishBtn");
const urduButton = document.querySelector("#urduBtn");
const checkerBody = document.querySelector("#checker-body");
const guideSearch = document.querySelector("#guide-search");
const guideSearchInput = document.querySelector("#guide-search-input");
const searchMessage = document.querySelector("#search-message");
const searchDetails = document.querySelector(".search-details");
const tocNavigation = document.querySelector('.toc-card nav[aria-label="Table of contents"]');
const menuButton = document.querySelector(".menu-button");
const menuPanel = document.querySelector("#site-menu");
const installAppButton = document.querySelector("#installAppButton");
const installMessage = document.querySelector("#installMessage");
const heroInstallMessage = document.querySelector("#heroInstallMessage");
const installAppButtons = Array.from(document.querySelectorAll("[data-install-app]"));
const unitCalculatorForm = document.querySelector("#unit-calculator-form");
const previousReadingInput = document.querySelector("#previous-reading");
const currentReadingInput = document.querySelector("#current-reading");
const unitCalculatorMessage = document.querySelector("#unit-calculator-message");
const unitCalculatorResult = document.querySelector("#unit-calculator-result");
const unitResultValue = document.querySelector("#unit-result-value");

if (
  !(billForm instanceof HTMLFormElement)
  || !(billInput instanceof HTMLInputElement)
  || !(referenceCount instanceof HTMLElement)
  || !(validationText instanceof HTMLElement)
  || !(accountModeToggle instanceof HTMLElement)
  || !(referenceModeButton instanceof HTMLButtonElement)
  || !(customerModeButton instanceof HTMLButtonElement)
  || !(rememberCheckbox instanceof HTMLInputElement)
  || !(rememberNote instanceof HTMLElement)
  || !(savedBillHistory instanceof HTMLElement)
  || !(savedBillsTitle instanceof HTMLElement)
  || !(savedBillList instanceof HTMLElement)
  || !(savedBillTemplate instanceof HTMLTemplateElement)
  || !(clearSavedBillsButton instanceof HTMLButtonElement)
  || !(resetButton instanceof HTMLButtonElement)
  || !(checkButton instanceof HTMLButtonElement)
  || !(formArea instanceof HTMLElement)
  || !(spinnerBox instanceof HTMLElement)
  || !(loadingText instanceof HTMLElement)
  || !(successBox instanceof HTMLElement)
  || !(successHeading instanceof HTMLElement)
  || !(resultNumberLabel instanceof HTMLElement)
  || !(resultNumber instanceof HTMLElement)
  || !(successDescription instanceof HTMLElement)
  || !(viewBillLink instanceof HTMLAnchorElement)
  || !(downloadBillLink instanceof HTMLAnchorElement)
  || !(checkAnotherButton instanceof HTMLButtonElement)
  || !(englishButton instanceof HTMLButtonElement)
  || !(urduButton instanceof HTMLButtonElement)
  || !(checkerBody instanceof HTMLElement)
  || !(guideSearch instanceof HTMLFormElement)
  || !(guideSearchInput instanceof HTMLInputElement)
  || !(searchMessage instanceof HTMLElement)
  || !(searchDetails instanceof HTMLDetailsElement)
  || !(tocNavigation instanceof HTMLElement)
  || !(menuButton instanceof HTMLButtonElement)
  || !(menuPanel instanceof HTMLElement)
  || !(installAppButton instanceof HTMLButtonElement)
  || !(installMessage instanceof HTMLElement)
  || !(heroInstallMessage instanceof HTMLElement)
  || installAppButtons.length === 0
  || installAppButtons.some((button) => !(button instanceof HTMLButtonElement))
  || !(unitCalculatorForm instanceof HTMLFormElement)
  || !(previousReadingInput instanceof HTMLInputElement)
  || !(currentReadingInput instanceof HTMLInputElement)
  || !(unitCalculatorMessage instanceof HTMLElement)
  || !(unitCalculatorResult instanceof HTMLElement)
  || !(unitResultValue instanceof HTMLElement)
) {
  throw new Error("The bill checker page is missing required interface elements.");
}

const BILL_ENDPOINT_URL = "https://mepcobillhub.pk/wp-content/plugins/mepco-core/view-bill-mepco.php";
const STORAGE_KEY = "mepcoBillCheck:savedBill";
const translations = {
  en: {
    brandTitle: "MEPCO BILL CHECK ONLINE",
    brandSubtitle: "CHECK YOUR BILL ONLINE",
    heading: "Check Your MEPCO Bill Online",
    description: "Enter your reference number or customer ID to view your bill.",
    numberTypeGroup: "Choose an account number type",
    refTitle: "Reference No",
    customerTitle: "Customer ID",
    refLabel: "Reference Number",
    customerLabel: "Customer ID",
    refPlaceholder: "Enter 14-digit reference number",
    customerPlaceholder: "Enter 10-digit customer ID",
    refHelp: "Use the 14-digit number printed on a previous bill.",
    customerHelp: "Use the 10-digit Customer ID printed near the reference number.",
    remember: "Remember on this device only",
    rememberNote: "Your saved bills stay in this browser",
    saved: "Saved on this device",
    historyTitle: "Saved bills on this device",
    clearHistory: "Clear history",
    clearHistoryConfirm: "Clear all saved bill history from this device?",
    historyCleared: "Saved bill history cleared from this device.",
    edit: "Edit saved bill",
    delete: "Delete saved bill",
    check: "Check Bill Now",
    reset: "Reset",
    validRef: "Valid reference number",
    validCustomer: "Valid Customer ID",
    invalidRef: "Enter a valid 14-digit reference number.",
    invalidCustomer: "Enter a valid 10-digit Customer ID.",
    digits: "digits",
    rememberFirst: "Enter the complete number first; this browser will remember it when all digits are entered.",
    removed: "The saved bill was removed from this device.",
    storageError: "Your browser could not save the number. You can still continue without remembering it.",
    storageReadError: "Browser storage is unavailable. You can still check a bill without saving the number.",
    invalidSaved: "Saved bill history was invalid and could not be restored.",
    loading: "Preparing your bill link…",
    successHeading: "Your bill is ready",
    resultRef: "Reference number",
    resultCustomer: "Customer ID",
    resultDescription: "Your bill is ready to view and download. Click on print option to print or download your bill.",
    resultDescriptionNoSave: "Your bill is ready. The number could not be saved on this device, but you can still continue below.",
    view: "Open bill",
    download: "Open bill to download / print",
    another: "Check another bill",
    linkError: "The bill link could not be prepared. Please try again.",
    searchEmpty: "Enter a word or topic to search this guide.",
    searchMissing: "No matching section found. Try “bill”, “payment”, or “reference”."
  },
  ur: {
    brandTitle: "میپکو بل چیک آن لائن",
    brandSubtitle: "اپنا بجلی بل چیک کریں",
    heading: "اپنا میپکو بل آن لائن چیک کریں",
    description: "اپنا بل دیکھنے کے لیے ریفرنس نمبر یا کسٹمر آئی ڈی درج کریں۔",
    numberTypeGroup: "اکاؤنٹ نمبر کی قسم منتخب کریں",
    refTitle: "ریفرنس نمبر",
    customerTitle: "کسٹمر آئی ڈی",
    refLabel: "ریفرنس نمبر",
    customerLabel: "کسٹمر آئی ڈی",
    refPlaceholder: "14 ہندسوں کا ریفرنس نمبر درج کریں",
    customerPlaceholder: "10 ہندسوں کا کسٹمر آئی ڈی درج کریں",
    refHelp: "پرانے بل پر درج 14 ہندسوں کا نمبر استعمال کریں۔",
    customerHelp: "ریفرنس نمبر کے قریب درج 10 ہندسوں کی کسٹمر آئی ڈی استعمال کریں۔",
    remember: "صرف اس ڈیوائس پر محفوظ رکھیں",
    rememberNote: "آپ کے محفوظ بل اسی براؤزر میں رہیں گے",
    saved: "اس ڈیوائس پر محفوظ ہے",
    historyTitle: "اس ڈیوائس پر محفوظ بل",
    clearHistory: "ہسٹری صاف کریں",
    clearHistoryConfirm: "کیا اس ڈیوائس سے تمام محفوظ بل حذف کر دیے جائیں؟",
    historyCleared: "اس ڈیوائس سے محفوظ بلوں کی ہسٹری صاف کر دی گئی ہے۔",
    edit: "محفوظ بل میں ترمیم کریں",
    delete: "محفوظ بل حذف کریں",
    check: "بل چیک کریں",
    reset: "دوبارہ کریں",
    validRef: "درست ریفرنس نمبر",
    validCustomer: "درست کسٹمر آئی ڈی",
    invalidRef: "درست 14 ہندسوں کا ریفرنس نمبر درج کریں۔",
    invalidCustomer: "درست 10 ہندسوں کی کسٹمر آئی ڈی درج کریں۔",
    digits: "ہندسے",
    rememberFirst: "پہلے مکمل نمبر درج کریں؛ تمام ہندسے لکھنے کے بعد یہ براؤزر اسے محفوظ کرے گا۔",
    removed: "محفوظ بل اس ڈیوائس سے حذف کر دیا گیا ہے۔",
    storageError: "براؤزر نمبر محفوظ نہیں کر سکا۔ آپ محفوظ کیے بغیر بھی جاری رکھ سکتے ہیں۔",
    storageReadError: "براؤزر اسٹوریج دستیاب نہیں۔ آپ نمبر محفوظ کیے بغیر بل چیک کر سکتے ہیں۔",
    invalidSaved: "محفوظ بلوں کی ہسٹری درست نہیں تھی اور اسے بحال نہیں کیا جا سکا۔",
    loading: "بل کا لنک تیار کیا جا رہا ہے…",
    successHeading: "بل کھولنے کا لنک تیار ہے",
    resultRef: "ریفرنس نمبر",
    resultCustomer: "کسٹمر آئی ڈی",
    resultDescription: "دونوں بٹن بل سروس کھولتے ہیں۔ وہاں اکاؤنٹ کی تفصیلات کی تصدیق کریں، پھر ڈاؤن لوڈ یا براؤزر کے پرنٹ کے اختیارات استعمال کریں۔",
    resultDescriptionNoSave: "بل کھولنے کا لنک تیار ہے۔ نمبر اس ڈیوائس پر محفوظ نہیں ہو سکا، لیکن آپ نیچے دیے گئے اختیارات سے جاری رکھ سکتے ہیں۔",
    view: "بل کھولیں",
    download: "ڈاؤن لوڈ / پرنٹ کے لیے کھولیں",
    another: "دوسرا بل چیک کریں",
    linkError: "بل کا لنک تیار نہیں ہو سکا۔ دوبارہ کوشش کریں۔",
    searchEmpty: "اس گائیڈ میں تلاش کے لیے کوئی لفظ یا موضوع درج کریں۔",
    searchMissing: "متعلقہ حصہ نہیں ملا۔ “bill”، “payment”، یا “reference” آزمائیں۔"
  }
};

let currentMode = "ref";
let currentLanguage = "en";
let currentResultSaved = true;
let rememberedBills = [];
let editingSavedBillKey = null;

function text(id) {
  const element = document.getElementById(id);
  if (!(element instanceof HTMLElement)) {
    throw new Error(`The bill checker page is missing #${id}.`);
  }
  return element;
}

function strings() {
  return translations[currentLanguage];
}

function expectedDigits() {
  return currentMode === "ref" ? 14 : 10;
}

function normalizeBillNumber(value) {
  return value
    .replace(/[٠-٩۰-۹]/g, (digit) => {
      const code = digit.charCodeAt(0);
      return String(code - (code >= 0x06f0 ? 0x06f0 : 0x0660));
    })
    .replace(/\D/g, "")
    .slice(0, expectedDigits());
}

function savedBillKey(savedBill) {
  return `${savedBill.mode}:${savedBill.number}`;
}

function updateSavedIndicators() {
  const t = strings();
  const fragment = document.createDocumentFragment();
  const rowTemplate = savedBillTemplate.content.firstElementChild;

  if (!(rowTemplate instanceof HTMLElement)) {
    throw new Error("The saved bill template is missing its bill card.");
  }

  rememberedBills.forEach((savedBill) => {
    const row = rowTemplate.cloneNode(true);
    const status = row.querySelector("[data-saved-status]");
    const type = row.querySelector("[data-saved-type]");
    const number = row.querySelector("[data-saved-number]");
    const useButton = row.querySelector("[data-use-saved]");
    const editButton = row.querySelector("[data-edit-saved]");
    const deleteButton = row.querySelector("[data-delete-saved]");

    if (
      !(row instanceof HTMLElement)
      || !(status instanceof HTMLElement)
      || !(type instanceof HTMLElement)
      || !(number instanceof HTMLElement)
      || !(useButton instanceof HTMLButtonElement)
      || !(editButton instanceof HTMLButtonElement)
      || !(deleteButton instanceof HTMLButtonElement)
    ) {
      throw new Error("The saved bill template is missing required interface elements.");
    }

    status.textContent = t.saved;
    type.textContent = savedBill.mode === "ref" ? t.resultRef : t.resultCustomer;
    number.textContent = savedBill.number;
    editButton.setAttribute("aria-label", t.edit);
    editButton.title = t.edit;
    deleteButton.setAttribute("aria-label", t.delete);
    deleteButton.title = t.delete;
    useButton.addEventListener("click", () => loadSavedBill(savedBill, false));
    editButton.addEventListener("click", () => loadSavedBill(savedBill, true));
    deleteButton.addEventListener("click", () => removeRememberedBill(savedBill));
    fragment.append(row);
  });

  savedBillList.replaceChildren(fragment);
  savedBillHistory.hidden = rememberedBills.length === 0;
}

function setRememberNote(message, isError) {
  rememberNote.textContent = message;
  rememberNote.classList.toggle("is-error", isError);
}

function clearValidation() {
  validationText.textContent = "";
  validationText.className = "validation-text";
  billInput.removeAttribute("aria-invalid");
}

function updateModeInterface() {
  const t = strings();
  const isReference = currentMode === "ref";
  const digits = expectedDigits();
  const showError = billInput.getAttribute("aria-invalid") === "true";

  referenceModeButton.classList.toggle("active", isReference);
  referenceModeButton.setAttribute("aria-pressed", String(isReference));
  customerModeButton.classList.toggle("active", !isReference);
  customerModeButton.setAttribute("aria-pressed", String(!isReference));
  text("refTitle").textContent = t.refTitle;
  text("custTitle").textContent = t.customerTitle;
  text("inputLabel").textContent = isReference ? t.refLabel : t.customerLabel;
  text("reference-help").textContent = isReference ? t.refHelp : t.customerHelp;
  text("reference-count").textContent = `${billInput.value.length} / ${digits}`;
  billInput.maxLength = digits;
  billInput.placeholder = isReference ? t.refPlaceholder : t.customerPlaceholder;
  billInput.setAttribute("aria-label", isReference ? t.refLabel : t.customerLabel);
  updateValidation(showError);
}

function updateLanguage(language) {
  currentLanguage = language;
  const t = strings();
  const isUrdu = language === "ur";

  checkerBody.lang = language;
  checkerBody.dir = isUrdu ? "rtl" : "ltr";
  accountModeToggle.setAttribute("aria-label", t.numberTypeGroup);
  text("mainTitle").textContent = t.brandTitle;
  text("urduTitle").textContent = isUrdu ? "اپنا بجلی بل چیک کریں" : t.brandSubtitle;
  text("toolHeading").textContent = t.heading;
  text("toolDesc").textContent = t.description;
  text("rememberLabel").textContent = t.remember;
  savedBillsTitle.textContent = t.historyTitle;
  clearSavedBillsButton.textContent = t.clearHistory;
  if (!rememberNote.classList.contains("is-error")) {
    rememberNote.textContent = t.rememberNote;
  }
  text("checkBtnText").textContent = t.check;
  resetButton.textContent = t.reset;
  loadingText.textContent = t.loading;
  successHeading.textContent = t.successHeading;
  resultNumberLabel.textContent = currentMode === "ref" ? t.resultRef : t.resultCustomer;
  text("successDescription").textContent = currentResultSaved ? t.resultDescription : t.resultDescriptionNoSave;
  viewBillLink.textContent = t.view;
  downloadBillLink.textContent = t.download;
  checkAnotherButton.textContent = t.another;
  englishButton.classList.toggle("active", !isUrdu);
  englishButton.setAttribute("aria-pressed", String(!isUrdu));
  urduButton.classList.toggle("active", isUrdu);
  urduButton.setAttribute("aria-pressed", String(isUrdu));
  updateModeInterface();
  updateSavedIndicators();
}

function updateValidation(showError) {
  const t = strings();
  const value = billInput.value;
  const valid = value.length === expectedDigits() && /^\d+$/.test(value);

  text("reference-count").textContent = `${value.length} / ${expectedDigits()}`;
  billInput.removeAttribute("aria-invalid");
  validationText.className = "validation-text";

  if (valid) {
    validationText.textContent = currentMode === "ref" ? t.validRef : t.validCustomer;
    validationText.classList.add("validation-success");
    return true;
  }

  if (value.length > 0) {
    validationText.textContent = showError
      ? (currentMode === "ref" ? t.invalidRef : t.invalidCustomer)
      : `${value.length} / ${expectedDigits()} ${t.digits}`;
    validationText.classList.add(showError ? "validation-error" : "validation-hint");
    if (showError) {
      billInput.setAttribute("aria-invalid", "true");
    }
  } else if (showError) {
    validationText.textContent = currentMode === "ref" ? t.invalidRef : t.invalidCustomer;
    validationText.classList.add("validation-error");
    billInput.setAttribute("aria-invalid", "true");
  }

  return false;
}

function saveRememberedBill() {
  const savedBill = {
    mode: currentMode,
    number: billInput.value
  };
  const newKey = savedBillKey(savedBill);
  const isEditingExisting = editingSavedBillKey !== null;
  const nextBills = rememberedBills.filter((bill) => {
    const key = savedBillKey(bill);
    return key !== newKey && key !== editingSavedBillKey;
  });
  nextBills.unshift(savedBill);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBills));
    rememberedBills = nextBills;
    if (isEditingExisting) {
      editingSavedBillKey = newKey;
    }
    updateSavedIndicators();
    setRememberNote(strings().rememberNote, false);
    return true;
  } catch (error) {
    console.error("Could not save the MEPCO bill history in this browser.", error);
    rememberCheckbox.checked = false;
    setRememberNote(strings().storageError, true);
    return false;
  }
}

function removeRememberedBill(savedBill) {
  const removedKey = savedBillKey(savedBill);
  const nextBills = rememberedBills.filter((bill) => savedBillKey(bill) !== removedKey);

  if (nextBills.length === rememberedBills.length) {
    return;
  }

  try {
    if (nextBills.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBills));
    }
    rememberedBills = nextBills;
    if (editingSavedBillKey === removedKey) {
      editingSavedBillKey = null;
    }
    if (currentMode === savedBill.mode && billInput.value === savedBill.number) {
      rememberCheckbox.checked = false;
    }
    updateSavedIndicators();
    setRememberNote(strings().removed, false);
  } catch (error) {
    console.error("Could not remove the saved MEPCO bill from this browser.", error);
    setRememberNote(strings().storageReadError, true);
  }
}

function clearRememberedBills() {
  if (rememberedBills.length === 0 || !window.confirm(strings().clearHistoryConfirm)) {
    return;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
    rememberedBills = [];
    editingSavedBillKey = null;
    rememberCheckbox.checked = false;
    updateSavedIndicators();
    setRememberNote(strings().historyCleared, false);
  } catch (error) {
    console.error("Could not clear the saved MEPCO bill history from this browser.", error);
    setRememberNote(strings().storageReadError, true);
  }
}

function restoreRememberedBill() {
  billInput.value = "";
  let savedValue;
  try {
    savedValue = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("Could not read the saved MEPCO bill history from this browser.", error);
    rememberCheckbox.disabled = true;
    setRememberNote(strings().storageReadError, true);
    return;
  }

  if (!savedValue) {
    return;
  }

  let savedBills;
  try {
    savedBills = JSON.parse(savedValue);
  } catch (error) {
    console.error("The saved MEPCO bill history could not be parsed.", error);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setRememberNote(strings().invalidSaved, true);
    } catch (removeError) {
      console.error("Could not remove invalid saved MEPCO bill data.", removeError);
      setRememberNote(strings().storageReadError, true);
    }
    return;
  }

  const candidates = Array.isArray(savedBills) ? savedBills : [savedBills];
  const uniqueBills = new Map();
  let hasInvalidBill = false;

  candidates.forEach((savedBill) => {
    const validMode = savedBill && (savedBill.mode === "ref" || savedBill.mode === "cust");
    const expectedLength = savedBill && savedBill.mode === "ref" ? 14 : 10;
    const validNumber = savedBill
      && typeof savedBill.number === "string"
      && savedBill.number.length === expectedLength
      && /^\d+$/.test(savedBill.number);

    if (!validMode || !validNumber) {
      hasInvalidBill = true;
      return;
    }

    const normalizedBill = { mode: savedBill.mode, number: savedBill.number };
    uniqueBills.set(savedBillKey(normalizedBill), normalizedBill);
  });

  if (hasInvalidBill) {
    console.error("Invalid entries in saved MEPCO bill history were not restored.");
  }

  rememberedBills = Array.from(uniqueBills.values());
  if (rememberedBills.length === 0) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      if (hasInvalidBill) {
        setRememberNote(strings().invalidSaved, true);
      }
    } catch (error) {
      console.error("Could not remove invalid saved MEPCO bill history.", error);
      setRememberNote(strings().storageReadError, true);
    }
    return;
  }

  if (!Array.isArray(savedBills) || JSON.stringify(savedBills) !== JSON.stringify(rememberedBills)) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rememberedBills));
    } catch (error) {
      console.error("Could not normalize the saved MEPCO bill history.", error);
      setRememberNote(strings().storageError, true);
    }
  }

  currentMode = rememberedBills[0].mode;
  rememberCheckbox.checked = true;
  updateModeInterface();
  updateSavedIndicators();
  if (!rememberNote.classList.contains("is-error")) {
    setRememberNote(strings().rememberNote, false);
  }
}

function prepareBillUrl() {
  const billUrl = new URL(BILL_ENDPOINT_URL);
  billUrl.searchParams.set("connection", "U");
  billUrl.searchParams.set(currentMode === "ref" ? "refno" : "appno", billInput.value);
  return billUrl.toString();
}

function setMode(mode) {
  if (mode === currentMode) {
    return;
  }

  currentMode = mode;
  billInput.value = "";
  editingSavedBillKey = null;
  clearValidation();
  updateModeInterface();
}

function loadSavedBill(savedBill, editExisting) {
  currentMode = savedBill.mode;
  billInput.value = savedBill.number;
  rememberCheckbox.checked = true;
  editingSavedBillKey = editExisting ? savedBillKey(savedBill) : null;
  clearValidation();
  updateModeInterface();
  setRememberNote(strings().rememberNote, false);
  billInput.focus();
  billInput.select();
}

billInput.addEventListener("input", () => {
  billInput.value = normalizeBillNumber(billInput.value);
  clearValidation();
  updateValidation(false);

  if (rememberCheckbox.checked) {
    if (billInput.value.length === expectedDigits()) {
      saveRememberedBill();
    }
  }
});

referenceModeButton.addEventListener("click", () => setMode("ref"));
customerModeButton.addEventListener("click", () => setMode("cust"));
englishButton.addEventListener("click", () => updateLanguage("en"));
urduButton.addEventListener("click", () => updateLanguage("ur"));
clearSavedBillsButton.addEventListener("click", clearRememberedBills);

rememberCheckbox.addEventListener("change", () => {
  if (!rememberCheckbox.checked) {
    editingSavedBillKey = null;
    setRememberNote(strings().rememberNote, false);
    return;
  }

  if (!updateValidation(true)) {
    setRememberNote(strings().rememberFirst, true);
    billInput.focus();
    return;
  }

  saveRememberedBill();
});

billForm.addEventListener("reset", (event) => {
  event.preventDefault();
  rememberCheckbox.checked = false;
  billInput.value = "";
  editingSavedBillKey = null;
  currentMode = "ref";
  currentResultSaved = true;
  formArea.hidden = false;
  spinnerBox.hidden = true;
  successBox.hidden = true;
  clearValidation();
  updateModeInterface();
  setRememberNote(strings().rememberNote, false);
});

billForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!updateValidation(true)) {
    billInput.focus();
    return;
  }

  const saved = !rememberCheckbox.checked || saveRememberedBill();
  currentResultSaved = saved;
  let destination;
  try {
    destination = prepareBillUrl();
  } catch (error) {
    console.error("Could not prepare the MEPCO bill service URL.", error);
    validationText.textContent = strings().linkError;
    validationText.className = "validation-text validation-error";
    return;
  }

  resultNumber.textContent = billInput.value;
  resultNumberLabel.textContent = currentMode === "ref" ? strings().resultRef : strings().resultCustomer;
  successDescription.textContent = saved ? strings().resultDescription : strings().resultDescriptionNoSave;
  viewBillLink.href = destination;
  downloadBillLink.href = destination;
  formArea.hidden = true;
  successBox.hidden = true;
  spinnerBox.hidden = false;
  checkButton.disabled = true;
  resetButton.disabled = true;

  window.setTimeout(() => {
    spinnerBox.hidden = true;
    successBox.hidden = false;
    checkButton.disabled = false;
    resetButton.disabled = false;
    successHeading.focus();
  }, 450);
});

unitCalculatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const previousReading = previousReadingInput.valueAsNumber;
  const currentReading = currentReadingInput.valueAsNumber;

  unitCalculatorMessage.hidden = true;
  unitCalculatorMessage.textContent = "";
  unitCalculatorResult.hidden = true;
  previousReadingInput.removeAttribute("aria-invalid");
  currentReadingInput.removeAttribute("aria-invalid");

  if (previousReadingInput.value.trim() === "" || !Number.isFinite(previousReading) || previousReading < 0) {
    unitCalculatorMessage.textContent = "Enter a valid, non-negative previous meter reading.";
    unitCalculatorMessage.hidden = false;
    previousReadingInput.setAttribute("aria-invalid", "true");
    previousReadingInput.focus();
    return;
  }

  if (currentReadingInput.value.trim() === "" || !Number.isFinite(currentReading) || currentReading < 0) {
    unitCalculatorMessage.textContent = "Enter a valid, non-negative current meter reading.";
    unitCalculatorMessage.hidden = false;
    currentReadingInput.setAttribute("aria-invalid", "true");
    currentReadingInput.focus();
    return;
  }

  if (currentReading < previousReading) {
    unitCalculatorMessage.textContent = "The current reading must be greater than or equal to the previous reading. Check that both readings are from the same meter.";
    unitCalculatorMessage.hidden = false;
    currentReadingInput.setAttribute("aria-invalid", "true");
    currentReadingInput.focus();
    return;
  }

  const unitsConsumed = Math.round((currentReading - previousReading) * 100) / 100;
  unitResultValue.textContent = new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 2
  }).format(unitsConsumed);
  unitCalculatorResult.hidden = false;
});

unitCalculatorForm.addEventListener("input", () => {
  unitCalculatorMessage.hidden = true;
  unitCalculatorMessage.textContent = "";
  unitCalculatorResult.hidden = true;
  previousReadingInput.removeAttribute("aria-invalid");
  currentReadingInput.removeAttribute("aria-invalid");
});

unitCalculatorForm.addEventListener("reset", () => {
  unitCalculatorMessage.hidden = true;
  unitCalculatorMessage.textContent = "";
  unitCalculatorResult.hidden = true;
  previousReadingInput.removeAttribute("aria-invalid");
  currentReadingInput.removeAttribute("aria-invalid");
});

checkAnotherButton.addEventListener("click", () => {
  successBox.hidden = true;
  formArea.hidden = false;
  billInput.focus();
});

guideSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = guideSearchInput.value.trim().toLocaleLowerCase();

  if (!query) {
    searchMessage.textContent = strings().searchEmpty;
    guideSearchInput.focus();
    return;
  }

  const sections = Array.from(document.querySelectorAll("main section[id], main article section[id]"));
  const matches = sections.filter((section) => section.textContent.toLocaleLowerCase().includes(query));
  const match = matches.find((section) => {
    const heading = section.querySelector("h1, h2, h3");
    return heading && heading.textContent.toLocaleLowerCase().includes(query);
  }) || matches.reduce((shortest, section) => (
    !shortest || section.textContent.length < shortest.textContent.length ? section : shortest
  ), null);

  if (!match) {
    searchMessage.textContent = strings().searchMissing;
    return;
  }

  const heading = match.querySelector("h1, h2, h3");
  searchMessage.textContent = heading ? `Opening: ${heading.textContent.trim()}` : "Opening the matching guide section.";
  if (menuButton.getAttribute("aria-expanded") === "true") {
    menuPanel.addEventListener("hidden.bs.collapse", () => {
      match.scrollIntoView({ behavior: "smooth", block: "start" });
    }, { once: true });
    window.bootstrap.Collapse.getOrCreateInstance(menuPanel).hide();
    return;
  }
  match.scrollIntoView({ behavior: "smooth", block: "start" });
});

const tocEntries = Array.from(tocNavigation.querySelectorAll('a[href^="#"]')).map((link) => {
  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!(target instanceof HTMLElement)) {
    throw new Error(`Table of contents link has no matching section: ${link.getAttribute("href")}`);
  }
  return { link, target };
});

function setActiveTocEntry(activeEntry) {
  tocEntries.forEach((entry) => {
    const isActive = activeEntry === entry;
    entry.link.classList.toggle("active", isActive);
    if (isActive) {
      entry.link.setAttribute("aria-current", "location");
    } else {
      entry.link.removeAttribute("aria-current");
    }
  });
}

let tocScrollFrame = 0;
function updateActiveTocFromScroll() {
  if (tocScrollFrame) {
    return;
  }

  tocScrollFrame = window.requestAnimationFrame(() => {
    tocScrollFrame = 0;
    const activationLine = window.innerHeight * 0.45;
    let activeEntry = null;
    let activeTop = Number.NEGATIVE_INFINITY;

    tocEntries.forEach((entry) => {
      const top = entry.target.getBoundingClientRect().top;
      if (top <= activationLine && top > activeTop) {
        activeEntry = entry;
        activeTop = top;
      }
    });

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      activeEntry = tocEntries[tocEntries.length - 1];
    }

    if (activeEntry) {
      setActiveTocEntry(activeEntry);
    }
  });
}

window.addEventListener("scroll", updateActiveTocFromScroll, { passive: true });
window.addEventListener("resize", updateActiveTocFromScroll);
updateActiveTocFromScroll();

let deferredInstallPrompt = null;
const isSecureAppOrigin = window.location.protocol === "https:"
  || (window.location.protocol === "http:"
    && ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname));
const isInstalled = window.matchMedia("(display-mode: standalone)").matches
  || navigator.standalone === true;

if (isInstalled) {
  installAppButtons.forEach((button) => {
    button.hidden = true;
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

installAppButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const message = button.dataset.installSource === "hero" ? heroInstallMessage : installMessage;
    if (!deferredInstallPrompt) {
      if (!isSecureAppOrigin) {
        message.textContent = "App installation requires HTTPS. Open this site over HTTPS (or localhost while developing) to install it.";
      } else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
        message.textContent = "To install on iPhone or iPad, open Share and choose Add to Home Screen.";
      } else {
        message.textContent = "Installation is not available yet. Open your browser menu and choose Install app or Add to Home Screen.";
      }
      message.hidden = false;
      return;
    }

    const installPrompt = deferredInstallPrompt;
    deferredInstallPrompt = null;

    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") {
        message.textContent = "MEPCO Bill Check is being installed.";
        message.hidden = false;
      } else {
        message.textContent = "Installation was cancelled. You can try again from your browser menu.";
        message.hidden = false;
      }
    } catch (error) {
      console.error("Could not open the MEPCO Bill Check install prompt.", error);
      message.textContent = "The install prompt could not be opened. Try installing from your browser menu.";
      message.hidden = false;
    }
  });
});

window.addEventListener("appinstalled", () => {
  installAppButtons.forEach((button) => {
    button.hidden = true;
  });
  installMessage.textContent = "MEPCO Bill Check is installed.";
  installMessage.hidden = false;
});

if ("serviceWorker" in navigator && isSecureAppOrigin) {
  navigator.serviceWorker.register("/service-worker.js").catch((error) => {
    console.error("Could not register the MEPCO Bill Check service worker.", error);
  });
}

updateLanguage("en");
restoreRememberedBill();
/* Gentle slide and fade for the content that changes with each toggle */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const animate = (selector, x, y) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.animate(
        [
          { opacity: 0, transform: `translate(${x}px, ${y}px)` },
          { opacity: 1, transform: 'translate(0, 0)' }
        ],
        { duration: 300, easing: 'ease-out' }
      );
    });
  };

  // Capture phase: runs before script.js moves the "active" class
  document.addEventListener('click', (event) => {
    const button = event.target.closest('.language-toggle .language-button');
    if (!button || button.classList.contains('active') || reduceMotion.matches) return;

    const isAccountToggle = Boolean(button.closest('.account-mode-toggle'));
    const isSecond = button === button.parentElement.lastElementChild;

    // Wait one frame so the new text is in place
    requestAnimationFrame(() => {
      if (isAccountToggle) {
        const rtl = button.closest('[dir="rtl"]') ? -1 : 1;
        animate('#inputLabel, #bill-form .input-row, #bill-form .field-hint-row',
          (isSecond ? 16 : -16) * rtl, 0);
      } else {
        animate('#checker-body, #mainTitle', 0, 8);
      }
    });
  }, true);
})();
