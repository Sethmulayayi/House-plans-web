const edpSupabase = window.edpSupabase || null;
const isLocalDemo = !edpSupabase && (
  window.location.protocol === 'file:'
  || ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname)
);

if (edpSupabase) {
  console.info('Supabase database client is configured.');
} else if (isLocalDemo) {
  console.info('Supabase is not configured; this site is using browser-local demo storage.');
} else {
  console.error('Supabase is not configured; account, listing, and purchase actions are disabled outside local development.');
}

const themeToggle = document.getElementById('theme-toggle');
const themeToggleLabel = document.getElementById('theme-toggle-label');
const themeStatus = document.getElementById('theme-status');
const themePreferenceKey = 'edp-theme-preference';

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(themePreferenceKey);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
  } catch (error) {
    console.error('Could not read the saved theme preference.', error);
    themeStatus.textContent = 'Theme preference could not be read; using your system setting.';
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function setTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme;
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
  themeToggleLabel.textContent = `${nextTheme === 'dark' ? 'Dark' : 'Light'} mode`;

  if (!persist) {
    return;
  }

  try {
    localStorage.setItem(themePreferenceKey, theme);
    themeStatus.textContent = `${theme === 'dark' ? 'Dark' : 'Light'} mode enabled.`;
  } catch (error) {
    console.error('Could not save the theme preference.', error);
    themeStatus.textContent = 'Theme changed for this session, but could not be saved.';
  }
}

setTheme(getInitialTheme());
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme, true);
});

const tabs = document.querySelectorAll('.auth-tab');
      const cards = document.querySelectorAll('.auth-card');
  const authTabs = document.querySelector('.auth-tabs');
      const uploadInput = document.getElementById('file-input');
      const uploadCard = document.getElementById('upload-card');
      const fileList = document.getElementById('file-list');
      const submitUploadButton = document.getElementById('submit-upload');
      const uploadProgress = document.getElementById('upload-progress');
      const uploadProgressLabel = document.getElementById('upload-progress-label');
      const uploadProgressWrap = document.getElementById('upload-progress-wrap');
      const uploadPersistenceNote = document.getElementById('upload-persistence-note');
      const sellerListingsSection = document.getElementById('seller-listings');
      const sellerListingsList = document.getElementById('seller-listings-list');
      const sellerListingsStatus = document.getElementById('seller-listings-status');
      if (edpSupabase) {
        uploadPersistenceNote.textContent = 'Submit your plan for review. Approved listings will appear in the marketplace.';
      } else if (!isLocalDemo) {
        uploadPersistenceNote.textContent = 'Online listings are unavailable until the site is connected to its account service.';
        submitUploadButton.disabled = true;
      }
      const uploadSubmit = document.querySelector('.upload-submit');
      const plotLengthInput = document.getElementById('plot-length');
      const plotWidthInput = document.getElementById('plot-width');
      const listingTitleInput = document.getElementById('listing-title');
      const listingProductTypeInput = document.getElementById('listing-product-type');
      const listingStyleInput = document.getElementById('listing-style');

      listingTitleInput.value = '';
      listingProductTypeInput.value = '';
      listingStyleInput.value = '';
      const listingPriceInput = document.getElementById('listing-price');
      const listingFloorsInput = document.getElementById('listing-floors');
      const listingBedroomsInput = document.getElementById('listing-bedrooms');
      const listingBathroomsInput = document.getElementById('listing-bathrooms');
      const listingDescriptionInput = document.getElementById('listing-description');
      const listingCouncilVerificationUrlInput = document.getElementById('listing-council-verification-url');
      const sellerEstimatedEarnings = document.getElementById('seller-estimated-earnings');
      const platformEstimatedShare = document.getElementById('platform-estimated-share');
      const sellerStartButton = document.getElementById('seller-start-button');

      function updateSellerEarningsEstimate() {
        const salePrice = Number(listingPriceInput.value);
        if (!Number.isFinite(salePrice) || salePrice <= 0) {
          sellerEstimatedEarnings.textContent = 'Enter a price to estimate K0.00';
          platformEstimatedShare.textContent = 'Platform share: K0.00';
          return;
        }

        sellerEstimatedEarnings.textContent = `You receive K${(salePrice * 0.8).toFixed(2)} (80%)`;
        platformEstimatedShare.textContent = `Expertise share: K${(salePrice * 0.2).toFixed(2)} (20%)`;
      }

      listingPriceInput.addEventListener('input', updateSellerEarningsEstimate);
      sellerStartButton.addEventListener('click', () => {
        listingTitleInput.focus();
        listingTitleInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      updateSellerEarningsEstimate();
      const listingImageInput = document.getElementById('listing-image');
      const listingPhotoName = document.getElementById('listing-photo-name');
      const listingPhotoPreviewWrap = document.getElementById('listing-photo-preview-wrap');
      const listingPhotoPreview = document.getElementById('listing-photo-preview');
      const listingFormFields = [listingTitleInput, listingProductTypeInput, listingStyleInput, listingPriceInput, listingFloorsInput, listingBedroomsInput, listingBathroomsInput, plotLengthInput, plotWidthInput, listingDescriptionInput, listingCouncilVerificationUrlInput];
      let listingPhotoObjectUrl = null;
      const accountSection = document.getElementById('account');
      const registerForm = document.querySelector('.auth-card.active form');
      const registerStatus = document.getElementById('register-status');
      const registerPasswordInput = document.getElementById('register-password');
      const loginForm = cards[1].querySelector('form');
      const loginIdentifierInput = document.getElementById('login-email');
      const loginPasswordInput = document.getElementById('login-password');
      const loginStatus = document.getElementById('login-status');
      const registerProfileFields = {
        firstName: document.getElementById('first-name'),
        lastName: document.getElementById('last-name'),
        phoneCountryCode: document.getElementById('register-phone-country'),
        phone: document.getElementById('register-phone'),
        email: document.getElementById('register-email'),
        accountType: document.getElementById('account-type'),
        designerFirm: document.getElementById('designer-firm'),
        designerRegistration: document.getElementById('designer-registration'),
        designerPortfolio: document.getElementById('designer-portfolio'),
      };
      const designerVerification = document.getElementById('designer-verification');
      const designerIdDocument = document.getElementById('designer-id-document');
      const designerQualificationDocument = document.getElementById('designer-qualification-document');
      const accountRoleLabel = document.getElementById('account-role-label');
      const accountVerificationStatus = document.getElementById('account-verification-status');
      const accountLogoutButton = document.getElementById('account-logout');

      function setAuthenticatedUI(isAuthenticated) {
        if (authTabs) {
          authTabs.hidden = isAuthenticated;
        }
        cards.forEach((card) => {
          card.hidden = isAuthenticated;
        });
        accountLogoutButton.hidden = !isAuthenticated;

        const shortcutLogin = document.getElementById('shortcut-marketplace-login');
        const shortcutLogout = document.getElementById('shortcut-marketplace-logout');
        if (shortcutLogin) {
          shortcutLogin.hidden = Boolean(isAuthenticated);
        }
        if (shortcutLogout) {
          shortcutLogout.hidden = !Boolean(isAuthenticated);
        }
      }

      function updateDesignerVerificationForm() {
        const isDesigner = registerProfileFields.accountType.value === 'Designer';
        designerVerification.hidden = !isDesigner;
        registerProfileFields.designerFirm.required = isDesigner;
        registerProfileFields.designerRegistration.required = isDesigner;
      }

      registerProfileFields.accountType.addEventListener('change', updateDesignerVerificationForm);
      updateDesignerVerificationForm();
      const accountTriggers = document.querySelectorAll('.create-account-btn, .nav-account-btn');
      const marketplaceShortcutTrigger = document.getElementById('marketplace-shortcut-trigger');
      const marketplaceShortcutMenu = document.getElementById('marketplace-shortcut-menu');

      if (marketplaceShortcutTrigger && marketplaceShortcutMenu) {
        marketplaceShortcutTrigger.addEventListener('click', () => {
          const willOpen = marketplaceShortcutMenu.hidden;
          marketplaceShortcutMenu.hidden = !willOpen;
          marketplaceShortcutTrigger.setAttribute('aria-expanded', String(willOpen));
        });

        document.addEventListener('click', (event) => {
          if (!event.target.closest('.marketplace-account-shortcuts')) {
            marketplaceShortcutMenu.hidden = true;
            marketplaceShortcutTrigger.setAttribute('aria-expanded', 'false');
          }
        });

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') {
            marketplaceShortcutMenu.hidden = true;
            marketplaceShortcutTrigger.setAttribute('aria-expanded', 'false');
            marketplaceShortcutTrigger.focus();
          }
        });

        marketplaceShortcutMenu.querySelector('[data-shortcut-view="saved"]')?.addEventListener('click', () => {
          sessionStorage.setItem('edp-open-saved-plans', 'true');
        });

        marketplaceShortcutMenu.querySelector('[data-shortcut-view="profile"]')?.addEventListener('click', () => {
          sessionStorage.setItem('edp-open-profile-settings', 'true');
        });

        if (sessionStorage.getItem('edp-open-profile-settings') === 'true' && window.location.hash === '#profile') {
          sessionStorage.removeItem('edp-open-profile-settings');
          window.setTimeout(() => {
            document.querySelector('.account-menu-item[data-account-view="profile"]')?.click();
          }, 0);
        }

        document.getElementById('shortcut-marketplace-logout')?.addEventListener('click', () => {
          document.getElementById('account-logout')?.click();
        });
      }
      const menuToggle = document.querySelector('.menu-toggle');
      const navigation = document.querySelector('.nav-links');
      const pageLinks = document.querySelectorAll('.nav-links a[data-page]');
      const availablePages = ['account', 'marketplace', 'featured', 'upload', 'contact', 'purchases', 'wallet', 'receipts', 'admin', 'plan', 'council', 'faq', 'terms', 'privacy', 'refund'];
      const requestedPage = new URLSearchParams(window.location.search).get('page');
      const currentPage = availablePages.includes(requestedPage) ? requestedPage : 'account';
      const currentRoute = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const marketplaceScrollReturnKey = 'edp-return-marketplace-at-top';
      const pendingPreviousRouteKey = 'edp-pending-previous-route';
      let previousAppRoute = '';
      try {
        const pendingPreviousRoute = sessionStorage.getItem(pendingPreviousRouteKey);
        if (pendingPreviousRoute && pendingPreviousRoute !== currentRoute) {
          previousAppRoute = pendingPreviousRoute;
        }
        sessionStorage.removeItem(pendingPreviousRouteKey);
      } catch {
        previousAppRoute = '';
      }
      if (currentPage === 'marketplace') {
        window.addEventListener('pageshow', () => {
          try {
            if (sessionStorage.getItem(marketplaceScrollReturnKey) !== 'true') {
              return;
            }
            sessionStorage.removeItem(marketplaceScrollReturnKey);
            window.scrollTo(0, 0);
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(() => window.scrollTo(0, 0));
            });
          } catch {
            window.scrollTo(0, 0);
          }
        });
      }
      document.body.dataset.page = currentPage;

      if (currentPage === 'council') {
        const referenceInput = document.getElementById('council-plan-reference');
        const officialLink = document.getElementById('council-official-link');
        const status = document.getElementById('council-verification-status');
        const reference = sessionStorage.getItem('edp-selected-plan-reference') || '';
        const councilUrl = sessionStorage.getItem('edp-selected-plan-council-url') || '';
        if (referenceInput) referenceInput.value = reference;
        if (officialLink) {
          try {
            const parsedUrl = new URL(councilUrl);
            if (['http:', 'https:'].includes(parsedUrl.protocol) && !parsedUrl.hostname.includes('share.google')) {
              officialLink.href = parsedUrl.toString();
              officialLink.removeAttribute('aria-disabled');
              officialLink.target = '_blank';
              officialLink.rel = 'noopener noreferrer';
              if (status) status.textContent = 'Open the official council portal to check this plan.';
            }
          } catch {
            officialLink.href = '#';
            officialLink.setAttribute('aria-disabled', 'true');
          }
        }
      }

      if (currentPage === 'plan') {
        const councilLink = document.getElementById('plan-council-verification-link');
        const storedCouncilUrl = sessionStorage.getItem('edp-selected-plan-council-url') || '';
        const councilUrl = storedCouncilUrl.includes('share.google/') ? '' : storedCouncilUrl;
        if (councilLink) {
          try {
            const parsedUrl = new URL(councilUrl);
            if (['http:', 'https:'].includes(parsedUrl.protocol) && !parsedUrl.hostname.includes('share.google')) {
              councilLink.href = parsedUrl.toString();
              councilLink.removeAttribute('aria-disabled');
            } else {
              councilLink.href = '#';
              councilLink.setAttribute('aria-disabled', 'true');
            }
          } catch {
            councilLink.href = '?page=council';
            councilLink.removeAttribute('target');
            councilLink.removeAttribute('rel');
            councilLink.removeAttribute('aria-disabled');
          }
        }
      }

      const policyPageTitles = {
        faq: 'Frequently Asked Questions',
        terms: 'Terms and Conditions',
        privacy: 'Privacy Policy',
        refund: 'Refund Policy'
      };
      if (policyPageTitles[currentPage]) {
        const policyTitle = document.getElementById('policy-page-title');
        const policyDraftList = document.getElementById('policy-draft-list');
        if (policyTitle) policyTitle.textContent = policyPageTitles[currentPage];
        if (policyDraftList) {
          const policyDrafts = {
            terms: '<details open><summary>Draft notice</summary><p>This draft is for internal review. It is not a final legal agreement and should be approved by you or legal counsel before publication.</p></details><details><summary>Accounts and conduct</summary><p>Users should provide accurate account information and use the marketplace lawfully.</p></details><details><summary>Listings and purchases</summary><p>The final terms should explain seller eligibility, listing review, buyer enquiries, payment confirmation, file delivery, intellectual property, warranties, limitations, and dispute handling.</p></details><details><summary>Intellectual property</summary><p>Uploaders should confirm that they own or have permission to sell each plan and the files attached to it.</p></details>',
            privacy: '<details open><summary>Draft notice</summary><p>This draft is for internal review and should be adapted to the actual data collection and storage practices before publication.</p></details><details><summary>Data collected</summary><p>Document account details, listing uploads, purchase records, support enquiries, ratings, local storage, cookies, analytics, and payment records.</p></details><details><summary>Use and sharing</summary><p>Explain why data is processed, which service providers receive it, whether data is sold or shared, and the legal basis or consent used where applicable.</p></details><details><summary>Retention and rights</summary><p>Define retention periods, account deletion, correction requests, access requests, security measures, and a contact route for privacy enquiries.</p></details>',
            refund: '<details open><summary>Draft notice</summary><p>This draft is for internal review and is not an approved customer-facing refund policy.</p></details><details><summary>Refund requests</summary><p>Define the request deadline, required evidence, contact method, and who reviews refund requests.</p></details><details><summary>Possible outcomes</summary><p>The final policy should cover duplicate purchases, defective or wrong files, delivery failures, confirmed fraudulent transactions, and completed file delivery.</p></details><details><summary>Payment reversals</summary><p>State whether refunds are returned to the original payment method and the typical review period.</p></details>',
            faq: ''
          };
          if (policyDrafts[currentPage]) policyDraftList.innerHTML = policyDrafts[currentPage];
        }
      }
      const plansGrid = document.querySelector('.plans-grid');
      const plansPagination = document.getElementById('plans-pagination');
      const loadMorePlansButton = document.getElementById('load-more-plans');
      const plansLoadStatus = document.getElementById('plans-load-status');
      const purchaseDialog = document.getElementById('purchase-dialog');
      const purchasePlanName = document.getElementById('purchase-plan-name');
      const purchaseAmount = document.getElementById('purchase-amount');
      const paymentStatus = document.getElementById('payment-status');
      const continuePaymentButton = document.getElementById('continue-payment');
      const mobileMoneyNumberField = document.getElementById('mobile-money-number-field');
      const mobileMoneyNumberInput = document.getElementById('mobile-money-number');
      const mobileMoneyNumberHint = document.getElementById('mobile-money-number-hint');
      const mobileMoneyPrefixRules = {
        'Airtel Money': { prefixes: ['077', '097'], hint: 'Airtel uses 077 or 097 (Zambia). Example: 0971234567.' },
        'MTN Mobile Money': { prefixes: ['076', '096'], hint: 'MTN uses 076 or 096 (Zambia). Example: 0961234567.' },
        'Zamtel Money': { prefixes: ['075', '095'], hint: 'Zamtel uses 075 or 095 (Zambia). Example: 0951234567.' },
      };
      let selectedPlan = null;
      let savedPlanRatings = {};
      let savedUploadedPlans = [];
      let ownedRemoteListings = [];
      let savedProfile = null;
      let currentAuthUser = null;
      let currentIsAdmin = false;

      const adminNavLink = document.getElementById('admin-nav-link');
      const adminAccountLink = document.getElementById('admin-account-link');
      const adminAccess = document.getElementById('admin-access');
      const adminConsole = document.getElementById('admin-console');
      const adminRefresh = document.getElementById('admin-refresh');
      const adminTableSelect = document.getElementById('admin-table-select');
      const adminSearchInput = document.getElementById('admin-search-input');
      const adminRecordCount = document.getElementById('admin-record-count');
      const adminTable = document.getElementById('admin-table');
      const adminStatus = document.getElementById('admin-status');

      async function syncSupabaseAccount(session) {
        if (!edpSupabase) {
          return;
        }

        const user = session?.user;
        currentAuthUser = user || null;
        currentIsAdmin = Boolean(user?.app_metadata?.role === 'admin');
        if (adminNavLink) {
          adminNavLink.hidden = !currentIsAdmin;
        }
        if (adminAccountLink) {
          adminAccountLink.hidden = !currentIsAdmin;
        }
        if (adminAccess && adminConsole) {
          adminAccess.hidden = currentIsAdmin;
          adminConsole.hidden = !currentIsAdmin;
          if (adminRefresh) {
            adminRefresh.hidden = !currentIsAdmin;
          }
        }
        if (currentPage === 'admin' && currentIsAdmin) {
          loadAdminTableRecords().catch((error) => {
            console.error('Could not load administration records.', error);
          });
        }
        if (!user) {
          savedProfile = null;
          ownedRemoteListings = [];
          savedPurchases = [];
          savedPlanIds.clear();
          savedPlanRatings = {};
          sellerListingsSection.hidden = true;
          setAuthenticatedUI(false);
          updateAccountIdentity(null);
          updateAccountDashboard();
          return;
        }

        const { data: profile, error } = await edpSupabase
          .from('profiles')
          .select('first_name, last_name, phone_country_code, phone, email, account_type, verification_status, designer_firm, designer_registration, designer_portfolio')
          .eq('id', user.id)
          .maybeSingle();
        if (error) {
          throw error;
        }

        const metadata = user.user_metadata || {};
        savedProfile = {
          id: user.id,
          firstName: profile?.first_name || metadata.first_name || '',
          lastName: profile?.last_name || metadata.last_name || '',
          phoneCountryCode: profile?.phone_country_code || metadata.phone_country_code || '',
          phone: profile?.phone || metadata.phone || '',
          email: profile?.email || user.email || '',
          accountType: profile?.account_type || metadata.account_type || 'Buyer',
          verificationStatus: profile?.verification_status || 'pending',
          designerFirm: profile?.designer_firm || metadata.designer_firm || '',
          designerRegistration: profile?.designer_registration || metadata.designer_registration || '',
          designerPortfolio: profile?.designer_portfolio || metadata.designer_portfolio || '',
        };
        Object.entries(registerProfileFields).forEach(([key, field]) => {
          if (typeof savedProfile[key] === 'string') {
            field.value = savedProfile[key];
          }
        });
        updateDesignerVerificationForm();
        setAuthenticatedUI(true);
        updateAccountDashboard();
        await loadOwnedListings();
        await loadSupabaseUserActivity();
        await loadSupabaseUserActivity();
      }

      let adminTableRecords = [];

      function formatAdminValue(value) {
        if (value === null || value === undefined || value === '') {
          return '—';
        }
        if (typeof value === 'boolean') {
          return value ? 'Yes' : 'No';
        }
        if (Array.isArray(value)) {
          return value.length ? value.join(', ') : '—';
        }
        if (typeof value === 'object') {
          return JSON.stringify(value);
        }
        return String(value);
      }

      function renderAdminTable() {
        if (!adminTable) {
          return;
        }

        const searchTerm = adminSearchInput?.value.trim().toLowerCase() || '';
        const filteredRecords = searchTerm
          ? adminTableRecords.filter((record) => Object.entries(record).some(([, value]) =>
              formatAdminValue(value).toLowerCase().includes(searchTerm)
            ))
          : adminTableRecords;

        const thead = adminTable.querySelector('thead');
        const tbody = adminTable.querySelector('tbody');
        thead.replaceChildren();
        tbody.replaceChildren();

        if (!filteredRecords.length) {
          const emptyRow = document.createElement('tr');
          const emptyCell = document.createElement('td');
          emptyCell.colSpan = 1;
          emptyCell.className = 'admin-empty-cell';
          emptyCell.textContent = adminTableRecords.length ? 'No matching records.' : 'No records found.';
          emptyRow.append(emptyCell);
          tbody.append(emptyRow);
        }

        if (filteredRecords.length) {
          const columns = Array.from(new Set(filteredRecords.flatMap((record) => Object.keys(record))));
          const headerRow = document.createElement('tr');
          columns.forEach((column) => {
            const header = document.createElement('th');
            header.scope = 'col';
            header.textContent = column.replaceAll('_', ' ');
            headerRow.append(header);
          });
          thead.append(headerRow);

          if (adminTableSelect?.value === 'listings') {
            const actionsHeader = document.createElement('th');
            actionsHeader.scope = 'col';
            actionsHeader.textContent = 'Moderation';
            headerRow.append(actionsHeader);
          }

          filteredRecords.forEach((record) => {
            const row = document.createElement('tr');
            columns.forEach((column) => {
              const cell = document.createElement('td');
              const displayValue = formatAdminValue(record[column]);
              cell.textContent = displayValue.length > 160 ? `${displayValue.slice(0, 157)}...` : displayValue;
              if (displayValue.length > 160) {
                cell.title = displayValue;
              }
              row.append(cell);
            });

            if (adminTableSelect?.value === 'listings' && record.id) {
              const actionsCell = document.createElement('td');
              actionsCell.className = 'admin-moderation-actions';
              const approveButton = document.createElement('button');
              approveButton.type = 'button';
              approveButton.className = 'admin-approve-button';
              approveButton.textContent = 'Approve';
              approveButton.disabled = record.verification_status === 'verified';
              approveButton.addEventListener('click', () => {
                updateAdminListingStatus(record.id, 'verified').catch((error) => {
                  adminStatus.textContent = error.message || 'Could not approve this listing.';
                });
              });

              const rejectButton = document.createElement('button');
              rejectButton.type = 'button';
              rejectButton.className = 'admin-reject-button';
              rejectButton.textContent = 'Reject';
              rejectButton.disabled = record.verification_status === 'rejected';
              rejectButton.addEventListener('click', () => {
                updateAdminListingStatus(record.id, 'rejected').catch((error) => {
                  adminStatus.textContent = error.message || 'Could not reject this listing.';
                });
              });

              actionsCell.append(approveButton, rejectButton);
              row.append(actionsCell);
            }
            tbody.append(row);
          });
        }

        if (adminRecordCount) {
          adminRecordCount.textContent = `${filteredRecords.length} record${filteredRecords.length === 1 ? '' : 's'}`;
        }
      }

      async function updateAdminListingStatus(recordId, status) {
        if (!edpSupabase || !currentIsAdmin) {
          adminStatus.textContent = 'Administrator access is required.';
          return;
        }

        adminStatus.textContent = `Setting listing status to ${status}...`;
        const { error } = await edpSupabase
          .from('listings')
          .update({ verification_status: status })
          .eq('id', recordId);
        if (error) {
          throw error;
        }
        adminStatus.textContent = `Listing ${status === 'verified' ? 'approved' : 'rejected'}.`;
        await loadAdminTableRecords();
      }

      async function loadAdminTableRecords() {
        if (!edpSupabase || !currentIsAdmin || !adminTableSelect) {
          return;
        }

        const tableName = adminTableSelect.value;
        if (adminStatus) {
          adminStatus.textContent = 'Loading records...';
        }

        const { data, error } = await edpSupabase
          .from(tableName)
          .select('*')
          .limit(500);
        if (error) {
          throw error;
        }

        adminTableRecords = Array.isArray(data) ? data : [];
        renderAdminTable();
        if (adminStatus) {
          adminStatus.textContent = `Loaded ${adminTableRecords.length} records from ${tableName}.`;
        }
      }

      if (adminTableSelect) {
        adminTableSelect.addEventListener('change', () => {
          adminSearchInput.value = '';
          loadAdminTableRecords().catch((error) => {
            console.error('Could not load administration table.', error);
            adminStatus.textContent = error.message || 'Could not load this table.';
          });
        });
      }

      if (adminSearchInput) {
        adminSearchInput.addEventListener('input', renderAdminTable);
      }

      if (adminRefresh) {
        adminRefresh.addEventListener('click', () => {
          loadAdminTableRecords().catch((error) => {
            console.error('Could not refresh administration table.', error);
            adminStatus.textContent = error.message || 'Could not refresh this table.';
          });
        });
      }

      if (edpSupabase) {
        edpSupabase.auth.onAuthStateChange((_event, session) => {
          window.setTimeout(() => {
            syncSupabaseAccount(session).catch((error) => {
              console.error('Could not load the signed-in profile.', error);
              loginStatus.textContent = 'Your account loaded, but profile details could not be retrieved.';
            });
          }, 0);
        });
        edpSupabase.auth.getSession().then(({ data, error }) => {
          if (error) {
            throw error;
          }
          return syncSupabaseAccount(data.session);
        }).catch((error) => {
          console.error('Could not restore the Supabase session.', error);
          loginStatus.textContent = 'Your online session could not be restored. Please sign in again.';
        });
      }

      if (isLocalDemo) {
        try {
          const storedPlans = JSON.parse(localStorage.getItem('edp-uploaded-plans') || '[]');
          savedUploadedPlans = Array.isArray(storedPlans)
            ? storedPlans.filter((listing) => listing && typeof listing.id === 'string' && typeof listing.imageData === 'string')
            : [];
        } catch {
          savedUploadedPlans = [];
        }
      }

      if (isLocalDemo) {
        try {
          savedProfile = JSON.parse(localStorage.getItem('edp-account-profile') || 'null');
          if (savedProfile && typeof savedProfile === 'object') {
            Object.entries(registerProfileFields).forEach(([key, field]) => {
              if (typeof savedProfile[key] === 'string') {
                field.value = savedProfile[key];
              }
            });
            updateDesignerVerificationForm();
            if (!savedProfile.phoneCountryCode && typeof savedProfile.phone === 'string' && savedProfile.phone.startsWith('+')) {
              const savedPhone = savedProfile.phone.replace(/[\s()-]/g, '');
              const matchingCode = Array.from(registerProfileFields.phoneCountryCode.options)
                .map((option) => option.value)
                .filter((code) => savedPhone.startsWith(code))
                .sort((first, second) => second.length - first.length)[0];
              if (matchingCode) {
                registerProfileFields.phoneCountryCode.value = matchingCode;
                registerProfileFields.phone.value = savedPhone.slice(matchingCode.length);
              }
            }
            registerStatus.textContent = 'Your profile is saved in this browser. Enter your password to update it.';
          }
        } catch {
          registerStatus.textContent = 'A saved profile could not be loaded from this browser.';
        }
      }

      setAuthenticatedUI(isLocalDemo && Boolean(savedProfile && sessionStorage.getItem('edp-local-session') === 'active'));

      async function hashPassword(password, salt) {
        const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
        const derivedBits = await crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
          key,
          256,
        );
        return Array.from(new Uint8Array(derivedBits), (byte) => byte.toString(16).padStart(2, '0')).join('');
      }

      registerForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!registerProfileFields.phone.value.trim() && !registerProfileFields.email.value.trim()) {
          registerStatus.textContent = 'Enter a phone number or email address to save your profile.';
          return;
        }

        const password = registerPasswordInput.value;
        const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
        if (!strongPassword.test(password)) {
          registerStatus.textContent = 'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.';
          registerPasswordInput.focus();
          return;
        }

        const profile = Object.fromEntries(
          Object.entries(registerProfileFields).map(([key, field]) => [key, field.value.trim()]),
        );

        if (profile.accountType === 'Designer') {
          if (!profile.designerFirm || !profile.designerRegistration) {
            registerStatus.textContent = 'Enter the studio name and professional registration number for designer verification.';
            return;
          }

          const existingStatus = savedProfile && savedProfile.accountType === 'Designer'
            ? savedProfile.verificationStatus
            : null;
          profile.verificationStatus = existingStatus === 'verified' ? 'verified' : 'pending';
          profile.verificationDocuments = {
            identity: designerIdDocument.files[0]?.name || savedProfile?.verificationDocuments?.identity || '',
            qualification: designerQualificationDocument.files[0]?.name || savedProfile?.verificationDocuments?.qualification || '',
          };
        } else {
          delete profile.verificationStatus;
          delete profile.verificationDocuments;
        }

        if (edpSupabase) {
          if (!profile.email) {
            registerStatus.textContent = 'Enter an email address to create an online account.';
            registerProfileFields.email.focus();
            return;
          }

          try {
            const { data, error } = await edpSupabase.auth.signUp({
              email: profile.email,
              password: registerPasswordInput.value,
              options: {
                data: {
                  first_name: profile.firstName,
                  last_name: profile.lastName,
                  phone_country_code: profile.phoneCountryCode,
                  phone: profile.phone,
                  account_type: profile.accountType,
                  designer_firm: profile.designerFirm || '',
                  designer_registration: profile.designerRegistration || '',
                  designer_portfolio: profile.designerPortfolio || '',
                },
              },
            });
            if (error) {
              throw error;
            }
            registerPasswordInput.value = '';
            if (data.session) {
              await syncSupabaseAccount(data.session);
              registerStatus.textContent = 'Your online account is ready.';
            } else {
              registerStatus.textContent = 'Check your email to confirm your account, then sign in.';
            }
          } catch (error) {
            console.error('Could not create the Supabase account.', error);
            registerStatus.textContent = error.message || 'Could not create your online account. Please try again.';
          }
          return;
        }

        if (!isLocalDemo) {
          registerStatus.textContent = 'Online registration is unavailable until the account service is configured.';
          return;
        }

        try {
          const passwordSalt = crypto.getRandomValues(new Uint8Array(16));
          profile.passwordSalt = Array.from(passwordSalt, (byte) => byte.toString(16).padStart(2, '0')).join('');
          profile.passwordHash = await hashPassword(registerPasswordInput.value, passwordSalt);
          localStorage.setItem('edp-account-profile', JSON.stringify(profile));
          savedProfile = profile;
          if (accountProfileTitle) {
            accountProfileTitle.textContent = `${profile.firstName || 'House Plan'} ${profile.lastName || 'Member'}`.trim();
          }
          updateAccountIdentity(profile);
          sessionStorage.setItem('edp-local-session', 'active');
          setAuthenticatedUI(true);
          registerPasswordInput.value = '';
          registerStatus.textContent = 'Profile saved in this browser. This demo does not create an online account.';
          window.location.assign('?page=account');
        } catch {
          registerStatus.textContent = 'Could not save your profile in this browser. Check your browser storage settings.';
        }
      });

      loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        loginStatus.textContent = '';

        if (edpSupabase) {
          const identifier = loginIdentifierInput.value.trim();
          const isEmail = identifier.includes('@');
          const phoneDigits = identifier.replace(/\D/g, '');
          const phone = identifier.startsWith('+')
            ? `+${phoneDigits}`
            : `+260${phoneDigits.replace(/^0/, '')}`;
          const credentials = isEmail ? { email: identifier } : { phone };

          try {
            const { data, error } = await edpSupabase.auth.signInWithPassword({
              ...credentials,
              password: loginPasswordInput.value,
            });
            if (error) {
              throw error;
            }
            await syncSupabaseAccount(data.session);
            loginPasswordInput.value = '';
            loginStatus.textContent = `Welcome back, ${savedProfile?.firstName || 'there'}.`;
          } catch (error) {
            console.error('Could not sign in to Supabase.', error);
            loginStatus.textContent = 'Email/phone or password is incorrect. Check your details and try again.';
          }
          return;
        }

        if (!isLocalDemo) {
          loginStatus.textContent = 'Online sign-in is unavailable until the account service is configured.';
          return;
        }

        if (!savedProfile) {
          loginStatus.textContent = 'No saved profile was found in this browser. Register first.';
          return;
        }

        if (typeof savedProfile.passwordHash !== 'string' || typeof savedProfile.passwordSalt !== 'string') {
          loginStatus.textContent = 'This saved profile has no local password. Register again to set one.';
          return;
        }

        const enteredIdentifier = loginIdentifierInput.value.trim();
        const normalizePhone = (phone) => phone.replace(/\D/g, '').replace(/^00/, '');
        const enteredPhone = normalizePhone(enteredIdentifier);
        const savedLocalPhone = normalizePhone(savedProfile.phone || '');
        const savedInternationalPhone = normalizePhone(savedProfile.phoneCountryCode || '')
          + savedLocalPhone.replace(/^0/, '');
        const matchesContact = enteredIdentifier.toLowerCase() === (savedProfile.email || '').toLowerCase()
          || (enteredPhone && (enteredPhone === savedInternationalPhone || enteredPhone === savedLocalPhone));

        if (!matchesContact) {
          loginStatus.textContent = 'Email/phone or password is incorrect. Check your details and try again.';
          return;
        }

        try {
          const saltBytes = savedProfile.passwordSalt.match(/.{2}/g) || [];
          const passwordSalt = Uint8Array.from(saltBytes, (byte) => Number.parseInt(byte, 16));
          const passwordHash = await hashPassword(loginPasswordInput.value, passwordSalt);
          if (passwordSalt.length !== 16 || passwordHash !== savedProfile.passwordHash) {
            loginStatus.textContent = 'Email/phone or password is incorrect. Check your details and try again.';
            return;
          }
        } catch {
          loginStatus.textContent = 'Local password verification is unavailable in this browser.';
          return;
        }

        if (accountProfileTitle) {
          accountProfileTitle.textContent = `${savedProfile.firstName || 'House Plan'} ${savedProfile.lastName || 'Member'}`.trim();
        }
        updateAccountIdentity(savedProfile);
        sessionStorage.setItem('edp-local-session', 'active');
        setAuthenticatedUI(true);
        loginStatus.textContent = `Welcome back, ${savedProfile.firstName || 'there'}. You are signed in on this browser.`;
      });

      accountLogoutButton.addEventListener('click', async () => {
        if (edpSupabase) {
          const { error } = await edpSupabase.auth.signOut();
          if (error) {
            loginStatus.textContent = 'Could not sign out online. Please try again.';
            return;
          }
        }

        sessionStorage.removeItem('edp-local-session');
        savedProfile = null;
        currentAuthUser = null;
        loginStatus.textContent = 'You have been logged out.';

        if (accountProfileTitle) {
          accountProfileTitle.textContent = 'House Plan Member';
        }
        if (accountRoleLabel) {
          accountRoleLabel.textContent = 'Plan buyer / seller';
        }
        if (accountVerificationStatus) {
          accountVerificationStatus.hidden = true;
        }

        document.querySelectorAll('.auth-tab').forEach((tab, index) => {
          tab.classList.toggle('active', index === 1);
        });
        cards.forEach((card, index) => {
          card.classList.toggle('active', index === 1);
        });
        setAuthenticatedUI(false);
      });

      try {
        if (isLocalDemo) {
          const storedRatings = JSON.parse(localStorage.getItem('edp-plan-ratings') || '{}');
          savedPlanRatings = storedRatings && typeof storedRatings === 'object' ? storedRatings : {};
        }
      } catch {
        savedPlanRatings = {};
      }

      function initialisePlanRating(ratingControl) {
        const ratingId = ratingControl.dataset.ratingId;
        const storedRating = Number(savedPlanRatings[ratingId]) || 0;
        const initialRating = Math.max(0, Math.min(5, storedRating));
        const feedback = document.createElement('span');
        feedback.className = 'rating-feedback';
        feedback.setAttribute('aria-live', 'polite');
        feedback.textContent = initialRating ? `${initialRating}/5` : 'Rate';
        ratingControl.appendChild(feedback);

        const ratingButtons = [];
        const updateRating = (rating) => {
          ratingButtons.forEach((button, index) => {
            const isSelected = index < rating;
            button.setAttribute('aria-pressed', String(isSelected));
            button.classList.toggle('is-active', isSelected);
          });
        };

        for (let rating = 1; rating <= 5; rating += 1) {
          const button = document.createElement('button');
          button.className = 'rating-star';
          button.type = 'button';
          button.textContent = '★';
          button.setAttribute('aria-label', `Rate ${rating} out of 5 stars`);
          button.setAttribute('aria-pressed', 'false');
          button.addEventListener('click', async () => {
            if (edpSupabase) {
              if (!/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(ratingId)) {
                planActionStatus.textContent = 'This sample plan is not connected to an online listing.';
                return;
              }
              if (!currentAuthUser) {
                planActionStatus.textContent = 'Sign in to rate verified online plans.';
                return;
              }
              const { error } = await edpSupabase.from('plan_ratings').upsert({
                listing_id: ratingId,
                user_id: currentAuthUser.id,
                rating,
              }, { onConflict: 'listing_id,user_id' });
              if (error) {
                console.error('Could not save your rating.', error);
                planActionStatus.textContent = 'Your rating could not be saved. Please try again.';
                return;
              }
            } else if (isLocalDemo) {
              try {
                savedPlanRatings[ratingId] = rating;
                localStorage.setItem('edp-plan-ratings', JSON.stringify(savedPlanRatings));
              } catch {
                // Keep the selected rating for this page view if storage is unavailable.
              }
            } else {
              planActionStatus.textContent = 'Online ratings are unavailable until the account service is configured.';
              return;
            }
            savedPlanRatings[ratingId] = rating;
            updateRating(rating);
            feedback.textContent = `${rating}/5`;
          });
          ratingButtons.push(button);
          ratingControl.insertBefore(button, feedback);
        }

        updateRating(initialRating);
        if (initialRating) {
          feedback.textContent = `${initialRating}/5`;
        }
      }

      document.querySelectorAll('.plan-rating[data-rating-id]').forEach(initialisePlanRating);

      const reviewForm = document.getElementById('review-form');
      const reviewNameInput = document.getElementById('review-name');
      const reviewMessageInput = document.getElementById('review-message');
      const reviewStatus = document.getElementById('review-status');
      const reviewList = document.getElementById('review-list');
      const reviewAverage = document.getElementById('review-average');
      const reviewStars = document.getElementById('review-stars');
      const reviewCount = document.getElementById('review-count');
      const reviewStorageKey = 'edp-visitor-reviews';
      let visitorReviews = [];

      if (isLocalDemo) {
        try {
          const storedReviews = JSON.parse(localStorage.getItem(reviewStorageKey) || '[]');
          visitorReviews = Array.isArray(storedReviews)
            ? storedReviews.filter((review) => review && typeof review.name === 'string' && typeof review.message === 'string')
            : [];
        } catch {
          visitorReviews = [];
        }
      }

      const reviewRatingInputs = Array.from(reviewForm.querySelectorAll('input[name="review-rating"]'));

      function updateReviewStarSelection(rating) {
        reviewRatingInputs.forEach((ratingInput) => {
          const label = reviewForm.querySelector(`label[for="${ratingInput.id}"]`);
          label?.classList.toggle('is-selected', Number(ratingInput.value) <= rating);
        });
      }

      reviewRatingInputs.forEach((ratingInput) => {
        ratingInput.addEventListener('change', () => {
          updateReviewStarSelection(Number(ratingInput.value));
        });
      });

      function getReviewStars(rating) {
        const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
        return '★'.repeat(safeRating) + '☆'.repeat(5 - safeRating);
      }

      function renderReviews() {
        reviewList.replaceChildren();

        if (!visitorReviews.length) {
          const emptyState = document.createElement('div');
          emptyState.className = 'review-empty';
          emptyState.textContent = 'No visitor reviews yet. Share the first experience.';
          reviewList.appendChild(emptyState);
        } else {
          visitorReviews.forEach((review) => {
            const card = document.createElement('article');
            card.className = 'review-card';

            const header = document.createElement('div');
            header.className = 'review-card-header';

            const name = document.createElement('h3');
            name.textContent = review.name;

            const actions = document.createElement('div');
            actions.className = 'review-card-actions';

            const stars = document.createElement('span');
            stars.className = 'review-card-stars';
            stars.textContent = getReviewStars(review.rating);
            stars.setAttribute('aria-label', `${review.rating} out of 5 stars`);

            const deleteButton = document.createElement('button');
            deleteButton.className = 'review-delete-button';
            deleteButton.type = 'button';
            deleteButton.textContent = '×';
            deleteButton.setAttribute('aria-label', `Delete review from ${review.name}`);
            deleteButton.title = 'Delete review';

            const reviewIndex = visitorReviews.indexOf(review);
            deleteButton.addEventListener('click', () => {
              if (!window.confirm(`Delete the review from ${review.name}?`)) {
                return;
              }

              visitorReviews.splice(reviewIndex, 1);
              try {
                localStorage.setItem(reviewStorageKey, JSON.stringify(visitorReviews));
                reviewStatus.textContent = 'Review deleted.';
              } catch {
                reviewStatus.textContent = 'Review removed for this session, but could not be updated in browser storage.';
              }
              renderReviews();
            });

            actions.appendChild(stars);
            if (isLocalDemo) {
              actions.appendChild(deleteButton);
            }

            const message = document.createElement('p');
            message.textContent = review.message;

            const date = document.createElement('time');
            const reviewDate = new Date(review.createdAt);
            if (!Number.isNaN(reviewDate.getTime())) {
              date.dateTime = reviewDate.toISOString();
              date.textContent = reviewDate.toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });
            } else {
              date.textContent = 'Recently submitted';
            }

            header.append(name, actions);
            card.append(header, message, date);
            reviewList.appendChild(card);
          });
        }

        const average = visitorReviews.length
          ? visitorReviews.reduce((total, review) => total + (Number(review.rating) || 0), 0) / visitorReviews.length
          : 0;
        const roundedAverage = Math.round(average * 10) / 10;
        reviewAverage.textContent = roundedAverage.toFixed(1);
        reviewStars.textContent = getReviewStars(Math.round(average));
        reviewStars.setAttribute('aria-label', `Average rating ${roundedAverage.toFixed(1)} out of 5`);
        reviewCount.textContent = `${visitorReviews.length} ${visitorReviews.length === 1 ? 'review' : 'reviews'}`;
      }

      async function loadApprovedSiteReviews() {
        if (!edpSupabase) {
          return;
        }
        const { data, error } = await edpSupabase
          .from('site_reviews')
          .select('id, display_name, rating, message, created_at')
          .eq('status', 'approved')
          .order('created_at', { ascending: false })
          .limit(50);
        if (error) {
          throw error;
        }
        visitorReviews = (data || []).map((review) => ({
          id: review.id,
          name: review.display_name,
          rating: review.rating,
          message: review.message,
          createdAt: review.created_at,
        }));
        renderReviews();
      }

      if (edpSupabase) {
        loadApprovedSiteReviews().catch((error) => {
          console.error('Could not load approved reviews.', error);
          reviewStatus.textContent = 'Approved reviews could not be loaded.';
        });
      }

      reviewForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const selectedRating = reviewForm.querySelector('input[name="review-rating"]:checked');
        const name = reviewNameInput.value.trim();
        const message = reviewMessageInput.value.trim();

        if (!name || !message || !selectedRating) {
          reviewStatus.textContent = 'Enter your name, rating, and review before posting.';
          return;
        }

        const review = {
          name,
          rating: Number(selectedRating.value),
          message,
          createdAt: new Date().toISOString(),
        };

        if (edpSupabase) {
          if (!currentAuthUser) {
            reviewStatus.textContent = 'Sign in before submitting a review.';
            return;
          }
          const { error } = await edpSupabase.from('site_reviews').insert({
            user_id: currentAuthUser.id,
            display_name: name,
            rating: review.rating,
            message,
            status: 'pending',
          });
          if (error) {
            console.error('Could not submit the review.', error);
            reviewStatus.textContent = 'Your review could not be submitted. Please try again.';
            return;
          }
          reviewForm.reset();
          updateReviewStarSelection(0);
          reviewStatus.textContent = 'Your review was submitted for moderation.';
          return;
        }

        if (!isLocalDemo) {
          reviewStatus.textContent = 'Online reviews are unavailable until the account service is configured.';
          return;
        }

        visitorReviews.unshift(review);
        try {
          localStorage.setItem(reviewStorageKey, JSON.stringify(visitorReviews));
          reviewStatus.textContent = 'Your review has been posted.';
        } catch {
          reviewStatus.textContent = 'Your review is visible for this session, but could not be saved in this browser.';
        }

        reviewForm.reset();
        updateReviewStarSelection(0);
        renderReviews();
      });

      renderReviews();

      document.querySelectorAll('main > section[data-page-view]').forEach((section) => {
        section.hidden = !section.dataset.pageView.split(/\s+/).includes(currentPage);
      });

      if (currentPage === 'account') {
        accountSection.hidden = false;
        accountSection.classList.add('visible');

        if (window.location.hash === '#profile') {
          const overview = document.getElementById('account-overview');
          const profilePanel = document.getElementById('profile-settings-panel');
          if (overview) overview.hidden = true;
          cards.forEach((card) => {
            card.hidden = true;
          });
          if (authTabs) authTabs.hidden = true;
          if (profilePanel) {
            profilePanel.hidden = false;
            profilePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }

      pageLinks.forEach((link) => {
        const isCurrentPage = link.dataset.page === currentPage;
        link.classList.toggle('active', isCurrentPage);
        if (isCurrentPage) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      document.querySelectorAll('a[href]').forEach((link) => {
        link.addEventListener('click', () => {
          if (link.target && link.target !== '_self') {
            return;
          }

          try {
            const destination = new URL(link.href, window.location.href);
            if (destination.origin !== window.location.origin || destination.pathname !== window.location.pathname) {
              return;
            }

            const destinationRoute = `${destination.pathname}${destination.search}${destination.hash}`;
            if (destinationRoute === currentRoute) {
              return;
            }

            sessionStorage.setItem(pendingPreviousRouteKey, currentRoute);
            if (
              currentPage === 'marketplace'
              && destination.search !== window.location.search
              && destination.searchParams.get('page') !== 'marketplace'
            ) {
              sessionStorage.setItem(marketplaceScrollReturnKey, 'true');
            }
          } catch {
            return;
          }
        });
      });

      if (menuToggle && navigation) {
        menuToggle.addEventListener('click', () => {
          const isOpen = navigation.classList.toggle('is-open');
          menuToggle.setAttribute('aria-expanded', String(isOpen));
          menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
        });

        pageLinks.forEach((link) => {
          link.addEventListener('click', () => {
            navigation.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
          });
        });


      document.querySelectorAll('.account-detail-back').forEach((backLink) => {
        backLink.addEventListener('click', (event) => {
          if (previousAppRoute && previousAppRoute !== currentRoute) {
            event.preventDefault();
            window.history.back();
            return;
          }

          if (document.referrer) {
            try {
              const previousPage = new URL(document.referrer);
              if (previousPage.origin === window.location.origin && previousPage.href !== window.location.href) {
                event.preventDefault();
                window.history.back();
              }
            } catch {
              return;
            }
          }
        });
      });

        document.addEventListener('click', (event) => {
          if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) {
            navigation.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
          }
        });
      }

      function openPurchaseDialog(plan) {
        if (!edpSupabase && !isLocalDemo) {
          planActionStatus.textContent = 'Purchases are unavailable until the account service is configured.';
          return;
        }
        if (edpSupabase && !plan.listingId) {
          planActionStatus.textContent = 'This sample plan is not connected to an approved online listing.';
          return;
        }
        selectedPlan = plan;
        purchasePlanName.textContent = selectedPlan.name;
        purchaseAmount.textContent = selectedPlan.price;
        paymentStatus.textContent = '';
        continuePaymentButton.hidden = false;
        mobileMoneyNumberField.hidden = true;
        mobileMoneyNumberInput.value = '+260';
        mobileMoneyNumberHint.textContent = '';
        document.querySelectorAll('input[name="payment-method"]').forEach((input) => {
          input.checked = false;
        });
        updateContinuePaymentAvailability();
        purchaseDialog.showModal();
      }

      const planSearchInput = document.getElementById('plan-search');
      const planBedroomsInput = document.getElementById('plan-bedrooms');
      const planPriceSelect = document.getElementById('plan-price');
      const planFloorsSelect = document.getElementById('plan-floors');
      const planStyleSelect = document.getElementById('plan-style');
      const clearPlanFiltersButton = document.getElementById('clear-filters');
      const planSortSelect = document.getElementById('plan-sort');
      const activeFilterChips = document.getElementById('active-filter-chips');

      planSearchInput.value = '';
      planBedroomsInput.value = '';
      const productTypeLabels = new Map([
        ['apartments', 'Apartments'],
        ['commercial', 'Commercial'],
        ['educational-facility', 'Educational Facility'],
        ['healthcare-facility', 'Healthcare Facility'],
        ['hotels-lodges', 'Hotels & Lodges'],
        ['residential', 'Residential'],
        ['water-tank-tower', 'Water Tank Tower'],
      ]);
      const styleLabels = new Map([
        ['modern', 'Modern House Plans'],
        ['contemporary', 'Contemporary House Plans'],
        ['bungalow', 'Bungalow House Plans'],
        ['luxury', 'Luxury House Plans'],
        ['rustic', 'Rustic House Plans'],
        ['country', 'Country House Plans'],
        ['family', 'Family House Plans'],
      ]);
      const productTypeCheckboxes = Array.from(document.querySelectorAll('.product-type-checkbox'));
      const productTypeCountLabels = document.querySelectorAll('[data-product-type-count]');
      const savedPlansToggle = document.getElementById('saved-plans-toggle');
      const savedPlansCount = document.getElementById('saved-plans-count');
      const compareTray = document.getElementById('compare-tray');
      const compareSelectionCount = document.getElementById('compare-selection-count');
      const compareOpenButton = document.getElementById('compare-open');
      const compareClearButton = document.getElementById('compare-clear');
      const comparisonDialog = document.getElementById('plan-comparison-dialog');
      const comparisonContent = document.getElementById('plan-comparison-content');
      const planActionStatus = document.getElementById('plan-action-status');
      const accountSavedCount = document.getElementById('account-saved-count');
      const accountListingCount = document.getElementById('account-listing-count');
      const accountPurchaseCount = document.getElementById('account-purchase-count');
      const accountProfileTitle = document.getElementById('account-title');
      const savedPlanIds = new Set();
      let savedPurchases = [];
      const comparedPlanIds = new Set();
      let showingSavedPlans = false;

      if (isLocalDemo) {
        try {
          const storedSavedPlanIds = JSON.parse(localStorage.getItem('edp-favorite-plans') || '[]');
          if (Array.isArray(storedSavedPlanIds)) {
            storedSavedPlanIds.forEach((planId) => {
              if (typeof planId === 'string') {
                savedPlanIds.add(planId);
              }
            });
          }
        } catch (error) {
          console.error('Could not load saved plans.', error);
          planActionStatus.textContent = 'Saved plans could not be loaded from this browser.';
        }
      }

      async function persistSavedPlanIds() {
        if (edpSupabase) {
          if (!currentAuthUser) {
            planActionStatus.textContent = 'Sign in to sync saved plans to your account.';
            return false;
          }

          const validIds = [...savedPlanIds].filter((planId) => /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(planId));
          try {
            const { data: existing, error: loadError } = await edpSupabase
              .from('saved_plans')
              .select('listing_id')
              .eq('user_id', currentAuthUser.id);
            if (loadError) {
              throw loadError;
            }

            const existingIds = (existing || []).map((row) => row.listing_id);
            const removedIds = existingIds.filter((planId) => !validIds.includes(planId));
            if (removedIds.length) {
              const { error } = await edpSupabase.from('saved_plans').delete()
                .eq('user_id', currentAuthUser.id).in('listing_id', removedIds);
              if (error) {
                throw error;
              }
            }

            const newIds = validIds.filter((planId) => !existingIds.includes(planId));
            if (newIds.length) {
              const { error } = await edpSupabase.from('saved_plans').insert(
                newIds.map((listingId) => ({ user_id: currentAuthUser.id, listing_id: listingId })),
              );
              if (error) {
                throw error;
              }
            }
            return true;
          } catch (error) {
            console.error('Could not sync saved plans.', error);
            planActionStatus.textContent = 'Saved plans could not be synced. Please try again.';
            return false;
          }
        }

        if (!isLocalDemo) {
          planActionStatus.textContent = 'Saved plans are unavailable until the account service is configured.';
          return false;
        }

        try {
          localStorage.setItem('edp-favorite-plans', JSON.stringify([...savedPlanIds]));
          return true;
        } catch (error) {
          console.error('Could not save your saved plans.', error);
          planActionStatus.textContent = 'Saved plans could not be saved in this browser.';
          return false;
        }
      }

      function getSavedPurchases() {
        if (edpSupabase) {
          return savedPurchases;
        }
        if (!isLocalDemo) {
          return [];
        }
        try {
          const purchases = JSON.parse(localStorage.getItem('edp-plan-purchases') || '[]');
          return Array.isArray(purchases) ? purchases : [];
        } catch {
          return [];
        }
      }

      async function loadSupabaseUserActivity() {
        if (!edpSupabase || !currentAuthUser) {
          return;
        }

        const [savedResult, ratingResult, purchaseResult] = await Promise.all([
          edpSupabase.from('saved_plans').select('listing_id').eq('user_id', currentAuthUser.id),
          edpSupabase.from('plan_ratings').select('listing_id, rating').eq('user_id', currentAuthUser.id),
          edpSupabase.from('purchases')
            .select('id, listing_id, plan_title, amount, status, payment_method, created_at')
            .eq('buyer_id', currentAuthUser.id)
            .order('created_at', { ascending: false }),
        ]);
        const dataError = savedResult.error || ratingResult.error || purchaseResult.error;
        if (dataError) {
          throw dataError;
        }

        savedPlanIds.clear();
        (savedResult.data || []).forEach((row) => savedPlanIds.add(row.listing_id));
        savedPlanRatings = Object.fromEntries((ratingResult.data || []).map((row) => [row.listing_id, row.rating]));
        savedPurchases = (purchaseResult.data || []).map((purchase) => ({
          id: purchase.id,
          listingId: purchase.listing_id,
          plan: purchase.plan_title,
          amount: `K ${Number(purchase.amount).toLocaleString('en-GB', { maximumFractionDigits: 2 })}`,
          status: purchase.status,
          paymentMethod: purchase.payment_method,
          createdAt: purchase.created_at,
        }));

        document.querySelectorAll('.plan-rating[data-rating-id]').forEach((ratingControl) => {
          ratingControl.replaceChildren();
          initialisePlanRating(ratingControl);
        });
        refreshPlanActionButtons();
        renderAccountDetailPages();
      }

      function renderAccountDetailPages() {
        const purchases = getSavedPurchases();
        const purchaseCount = document.getElementById('purchases-detail-count');
        const purchaseList = document.getElementById('purchases-detail-list');
        const receiptCount = document.getElementById('receipts-detail-count');
        const receiptList = document.getElementById('receipts-detail-list');

        if (purchaseCount) {
          purchaseCount.textContent = `${purchases.length} ${purchases.length === 1 ? 'purchase' : 'purchases'}`;
        }
        if (receiptCount) {
          receiptCount.textContent = `${purchases.length} ${purchases.length === 1 ? 'receipt' : 'receipts'}`;
        }

        if (purchaseList) {
          purchaseList.replaceChildren();
          if (!purchases.length) {
            const empty = document.createElement('div');
            empty.className = 'account-detail-empty';
            empty.textContent = 'No house plan purchases yet.';
            purchaseList.appendChild(empty);
          } else {
            purchases.forEach((purchase) => {
              const card = document.createElement('article');
              card.className = 'account-detail-card';

              const title = document.createElement('h2');
              title.textContent = purchase.plan || 'House plan';

              const amount = document.createElement('strong');
              amount.textContent = purchase.amount || 'Amount pending';

              const status = document.createElement('small');
              status.textContent = `Status: ${purchase.status || 'pending'}`;

              const date = document.createElement('time');
              const purchaseDate = new Date(purchase.createdAt);
              date.textContent = Number.isNaN(purchaseDate.getTime())
                ? 'Recently purchased'
                : purchaseDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

              card.append(title, amount, status, date);
              if (purchase.status === 'completed' && purchase.listingId) {
                const downloadStatus = document.createElement('small');
                downloadStatus.setAttribute('role', 'status');
                const downloadButton = document.createElement('button');
                downloadButton.className = 'btn btn-primary';
                downloadButton.type = 'button';
                downloadButton.textContent = 'Download plan files';
                downloadButton.addEventListener('click', () => downloadCompletedPurchase(purchase, downloadStatus));
                card.append(downloadButton, downloadStatus);
              }
              purchaseList.appendChild(card);
            });
          }
        }

        if (receiptList) {
          receiptList.replaceChildren();
          if (!purchases.length) {
            const empty = document.createElement('div');
            empty.className = 'account-detail-empty';
            empty.textContent = 'Payment receipts will appear here after confirmation.';
            receiptList.appendChild(empty);
          } else {
            purchases.forEach((purchase, index) => {
              const card = document.createElement('article');
              card.className = 'account-detail-card';

              const title = document.createElement('h2');
              title.textContent = `Receipt ${String(purchases.length - index).padStart(3, '0')}`;

              const plan = document.createElement('strong');
              plan.textContent = purchase.plan || 'House plan';

              const amount = document.createElement('small');
              amount.textContent = purchase.amount || 'Amount pending';

              const status = document.createElement('small');
              status.textContent = `Status: ${purchase.status || 'pending'}`;

              card.append(title, plan, amount, status);
              receiptList.appendChild(card);
            });
          }
        }
      }

      function updateAccountIdentity(profile) {
        if (!profile) {
          accountRoleLabel.textContent = 'Plan buyer / seller';
          accountVerificationStatus.hidden = true;
          return;
        }

        if (profile.accountType === 'Designer') {
          accountRoleLabel.textContent = 'Designer account';
          accountVerificationStatus.hidden = false;
          accountVerificationStatus.classList.toggle('verified', profile.verificationStatus === 'verified');
          accountVerificationStatus.textContent = profile.verificationStatus === 'verified'
            ? 'Verified designer'
            : 'Designer verification pending';
          return;
        }

        accountRoleLabel.textContent = profile.accountType || 'Plan buyer / seller';
        accountVerificationStatus.hidden = true;
      }

      function updateAccountDashboard() {
        if (accountProfileTitle && savedProfile) {
          accountProfileTitle.textContent = `${savedProfile.firstName || 'House Plan'} ${savedProfile.lastName || 'Member'}`.trim();
        }
        updateAccountIdentity(savedProfile);
        if (accountSavedCount) {
          accountSavedCount.textContent = String(savedPlanIds.size);
        }
        if (accountListingCount) {
          accountListingCount.textContent = String(edpSupabase ? ownedRemoteListings.length : savedUploadedPlans.length);
        }
        if (accountPurchaseCount) {
          accountPurchaseCount.textContent = String(getSavedPurchases().length);
        }
      }

      function refreshPlanActionButtons() {
        plansGrid.querySelectorAll('.plan-card').forEach((card) => {
          const planId = card.dataset.planId;
          const favoriteButton = card.querySelector('[data-plan-action="favorite"]');
          const compareButton = card.querySelector('[data-plan-action="compare"]');
          const isSaved = savedPlanIds.has(planId);
          const isCompared = comparedPlanIds.has(planId);

          favoriteButton.setAttribute('aria-pressed', String(isSaved));
          favoriteButton.textContent = isSaved ? 'Saved' : 'Save plan';
          compareButton.setAttribute('aria-pressed', String(isCompared));
          compareButton.textContent = isCompared ? 'Remove from compare' : 'Add to compare';
          compareButton.disabled = !isCompared && comparedPlanIds.size >= 3;
        });

        savedPlansCount.textContent = String(savedPlanIds.size);
        updateAccountDashboard();
        savedPlansToggle.setAttribute('aria-pressed', String(showingSavedPlans));
        savedPlansToggle.querySelector('.saved-plans-label').textContent = showingSavedPlans
          ? 'Show all plans'
          : 'Saved plans';
        compareTray.hidden = comparedPlanIds.size === 0;
        compareSelectionCount.textContent = `${comparedPlanIds.size} ${comparedPlanIds.size === 1 ? 'plan' : 'plans'} selected`;
        compareOpenButton.disabled = comparedPlanIds.size < 2;
        compareOpenButton.textContent = `Compare plans (${comparedPlanIds.size}/3)`;
      }

      async function removePlanFromCollections(planId) {
        const wasSaved = savedPlanIds.delete(planId);
        comparedPlanIds.delete(planId);
        if (wasSaved) {
          await persistSavedPlanIds();
        }
        refreshPlanActionButtons();
      }

      function updateProductTypeCounts() {
        const counts = Object.fromEntries([...productTypeLabels.keys()].map((productType) => [productType, 0]));
        plansGrid.querySelectorAll('.plan-card').forEach((card) => {
          const productType = productTypeLabels.has(card.dataset.productType)
            ? card.dataset.productType
            : 'residential';
          counts[productType] += 1;
        });
        productTypeCountLabels.forEach((countLabel) => {
          countLabel.textContent = String(counts[countLabel.dataset.productTypeCount] || 0);
        });
      }

      function openPlanComparison() {
        const selectedCards = Array.from(plansGrid.querySelectorAll('.plan-card'))
          .filter((card) => comparedPlanIds.has(card.dataset.planId));
        if (selectedCards.length < 2) {
          planActionStatus.textContent = 'Select at least two plans to compare.';
          return;
        }

        const specifications = new Map(selectedCards.map((card) => [
          card,
          new Map(Array.from(card.querySelectorAll('.plan-spec')).map((spec) => [
            spec.querySelector('span').textContent.trim(),
            spec.querySelector('strong').textContent.trim(),
          ])),
        ]));
        const specificationLabels = [...new Set(
          selectedCards.flatMap((card) => [...specifications.get(card).keys()]),
        )];
        const rows = [
          ['Product type', (card) => productTypeLabels.get(card.dataset.productType) || 'Residential'],
          ['Price', (card) => card.querySelector('.plan-price')?.textContent.trim() || '—'],
          ['Style', (card) => styleLabels.get(card.dataset.style) || 'Not specified'],
          ['Plan files', (card) => card.querySelector('.plan-format')?.textContent.trim() || 'Not specified'],
          ...specificationLabels.map((label) => [
            label,
            (card) => specifications.get(card).get(label) || '—',
          ]),
        ];
        const table = document.createElement('table');
        table.className = 'comparison-table';
        const caption = table.createCaption();
        caption.className = 'visually-hidden';
        caption.textContent = 'House plan comparison';

        const tableHead = table.createTHead();
        const headingRow = tableHead.insertRow();
        const detailsHeading = document.createElement('th');
        detailsHeading.scope = 'col';
        detailsHeading.textContent = 'Plan details';
        headingRow.appendChild(detailsHeading);
        selectedCards.forEach((card) => {
          const heading = document.createElement('th');
          heading.scope = 'col';
          heading.textContent = card.querySelector('.plan-title').textContent.trim();
          headingRow.appendChild(heading);
        });

        const tableBody = table.createTBody();
        rows.forEach(([label, getValue]) => {
          const row = tableBody.insertRow();
          const rowHeading = document.createElement('th');
          rowHeading.scope = 'row';
          rowHeading.textContent = label;
          row.appendChild(rowHeading);
          selectedCards.forEach((card) => {
            const cell = row.insertCell();
            cell.textContent = getValue(card);
          });
        });

        comparisonContent.replaceChildren(table);
        comparisonDialog.showModal();
      }

      plansGrid.addEventListener('click', async (event) => {
        const actionButton = event.target.closest('[data-plan-action]');
        if (!actionButton) {
          return;
        }

        const card = actionButton.closest('.plan-card');
        const planId = card.dataset.planId;
        if (actionButton.dataset.planAction === 'favorite') {
          if (edpSupabase && !/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(planId)) {
            planActionStatus.textContent = 'This sample plan is not connected to an online listing.';
            return;
          }
          if (savedPlanIds.has(planId)) {
            savedPlanIds.delete(planId);
          } else {
            savedPlanIds.add(planId);
          }

          if (!await persistSavedPlanIds()) {
            if (savedPlanIds.has(planId)) {
              savedPlanIds.delete(planId);
            } else {
              savedPlanIds.add(planId);
            }
          } else {
            planActionStatus.textContent = savedPlanIds.has(planId)
              ? 'Plan added to saved plans.'
              : 'Plan removed from saved plans.';
          }
          refreshPlanActionButtons();
          applyPlanFilters();
          return;
        }

        if (comparedPlanIds.has(planId)) {
          comparedPlanIds.delete(planId);
          planActionStatus.textContent = 'Plan removed from comparison.';
        } else if (comparedPlanIds.size >= 3) {
          planActionStatus.textContent = 'Compare up to three plans at a time.';
          return;
        } else {
          comparedPlanIds.add(planId);
          planActionStatus.textContent = 'Plan added to comparison.';
        }
        refreshPlanActionButtons();
      });

      if (sessionStorage.getItem('edp-open-saved-plans') === 'true') {
        sessionStorage.removeItem('edp-open-saved-plans');
        showingSavedPlans = true;
        refreshPlanActionButtons();
        applyPlanFilters();
        requestAnimationFrame(() => {
          document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      savedPlansToggle.addEventListener('click', () => {
        showingSavedPlans = !showingSavedPlans;
        refreshPlanActionButtons();
        applyPlanFilters();
        scheduleRemoteListingsRefresh();
        planActionStatus.textContent = showingSavedPlans ? 'Showing saved plans.' : 'Showing all plans.';
      });

      compareOpenButton.addEventListener('click', openPlanComparison);
      compareClearButton.addEventListener('click', () => {
        comparedPlanIds.clear();
        refreshPlanActionButtons();
        planActionStatus.textContent = 'Plan comparison selection cleared.';
      });
      document.getElementById('close-plan-comparison').addEventListener('click', () => {
        comparisonDialog.close();
      });
      refreshPlanActionButtons();
      updateAccountDashboard();
      renderAccountDetailPages();

      const walletAddFundsButton = document.getElementById('wallet-add-funds');
      const walletWithdrawButton = document.getElementById('wallet-withdraw');
      const walletActionStatus = document.getElementById('wallet-action-status');

      walletAddFundsButton?.addEventListener('click', () => {
        walletActionStatus.textContent = 'Choose a house plan and payment method to add funds or complete a purchase.';
      });

      walletWithdrawButton?.addEventListener('click', () => {
        walletActionStatus.textContent = 'No available seller balance is ready for withdrawal.';
      });

      function applyPlanFilters() {
        const searchValue = planSearchInput.value.trim().toLowerCase();
        const bedroomQuery = planBedroomsInput.value.trim();
        const selectedPrice = planPriceSelect.value;
        const selectedFloors = planFloorsSelect.value;
        const selectedStyle = planStyleSelect.value;
        const selectedProductTypes = productTypeCheckboxes
          .filter((checkbox) => checkbox.checked)
          .map((checkbox) => checkbox.value);

        plansGrid.querySelectorAll('.plan-card').forEach((card, cardIndex) => {
          const title = (card.dataset.planTitle || '').toLowerCase();
          const planId = (card.dataset.planId || '').toLowerCase();
          const style = (card.dataset.style || '').toLowerCase();
          const styleLabel = styleLabels.get(style) || '';
          const searchableText = `${title} ${planId} ${style} ${styleLabel} ${card.textContent}`.toLowerCase();
          const bedrooms = Number(card.dataset.bedrooms || 0);
          const price = Number(card.dataset.price || 0);
          const floors = Number(card.dataset.floors || 0);

          const matchesSearch = !searchValue || searchableText.includes(searchValue);
          const matchesBedrooms = !bedroomQuery || (/^\d+$/.test(bedroomQuery) && bedrooms === Number(bedroomQuery));
          const matchesPrice = !selectedPrice || (
            selectedPrice === 'under-2000' ? price < 2000 :
            selectedPrice === '2000-2500' ? price >= 2000 && price <= 2500 :
            selectedPrice === '2500-plus' ? price >= 2500 :
            true
          );
          const matchesFloors = !selectedFloors || floors === Number(selectedFloors);
          const matchesStyle = !selectedStyle || style === selectedStyle;
          const productType = productTypeLabels.has(card.dataset.productType)
            ? card.dataset.productType
            : 'residential';
          const matchesProductType = !selectedProductTypes.length || selectedProductTypes.includes(productType);
          const matchesSavedPlans = !showingSavedPlans || savedPlanIds.has(card.dataset.planId);

          const matchesFeaturedLimit = currentPage !== 'featured' || cardIndex < 6 || card.dataset.remotePlan === 'true';
          card.hidden = !(matchesSearch && matchesBedrooms && matchesPrice && matchesFloors && matchesStyle && matchesProductType && matchesSavedPlans && matchesFeaturedLimit);
        });

        const visibleCards = Array.from(plansGrid.querySelectorAll('.plan-card:not([hidden])'));
        const sortMode = planSortSelect?.value || 'newest';
        visibleCards.sort((first, second) => {
          if (sortMode === 'price-low') return Number(first.dataset.price || 0) - Number(second.dataset.price || 0);
          if (sortMode === 'price-high') return Number(second.dataset.price || 0) - Number(first.dataset.price || 0);
          if (sortMode === 'largest-area') {
            const firstArea = Number(String(first.querySelector('.plan-spec:last-child strong')?.textContent || '0').replace(/[^\d.]/g, ''));
            const secondArea = Number(String(second.querySelector('.plan-spec:last-child strong')?.textContent || '0').replace(/[^\d.]/g, ''));
            return secondArea - firstArea;
          }
          return 0;
        }).forEach((card) => plansGrid.appendChild(card));

        if (activeFilterChips) {
          activeFilterChips.replaceChildren();
          const chips = [];
          if (searchValue) chips.push(['Search', planSearchInput.value, planSearchInput]);
          if (bedroomQuery) chips.push(['Bedrooms', bedroomQuery, planBedroomsInput]);
          if (selectedPrice) chips.push(['Price', planPriceSelect.options[planPriceSelect.selectedIndex].text, planPriceSelect]);
          if (selectedFloors) chips.push(['Floors', selectedFloors, planFloorsSelect]);
          if (selectedStyle) chips.push(['Style', styleLabels.get(selectedStyle) || selectedStyle, planStyleSelect]);
          selectedProductTypes.forEach((type) => chips.push(['Type', productTypeLabels.get(type) || type, productTypeCheckboxes.find((item) => item.value === type)]));

          chips.forEach(([label, value, control]) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'active-filter-chip';
            chip.setAttribute('aria-label', `Remove ${label}: ${value}`);
            chip.innerHTML = `<span>${label}: ${value}</span><b aria-hidden="true">×</b>`;
            chip.addEventListener('click', () => {
              if (control?.type === 'checkbox') control.checked = false;
              else if (control) control.value = '';
              applyPlanFilters();
              scheduleRemoteListingsRefresh();
            });
            activeFilterChips.appendChild(chip);
          });
          activeFilterChips.hidden = chips.length === 0;
        }
      }

      [planSearchInput, planBedroomsInput, planPriceSelect, planFloorsSelect, planStyleSelect].forEach((filterControl) => {
        const handleFilterChange = () => {
          applyPlanFilters();
          scheduleRemoteListingsRefresh();
        };
        filterControl.addEventListener('input', handleFilterChange);
        filterControl.addEventListener('change', handleFilterChange);
      });
      planSortSelect?.addEventListener('change', () => {
        applyPlanFilters();
      });

      productTypeCheckboxes.forEach((checkbox) => {
        checkbox.addEventListener('change', () => {
          applyPlanFilters();
          scheduleRemoteListingsRefresh();
        });
      });
      updateProductTypeCounts();

      clearPlanFiltersButton.addEventListener('click', () => {
        planSearchInput.value = '';
        planBedroomsInput.value = '';
        planPriceSelect.value = '';
        planFloorsSelect.value = '';
        planStyleSelect.value = '';
        productTypeCheckboxes.forEach((checkbox) => {
          checkbox.checked = false;
        });
        applyPlanFilters();
        scheduleRemoteListingsRefresh();
      });


      document.querySelectorAll('.plan-card').forEach((card) => {
        const title = card.querySelector('.plan-title');
        if (!title || title.closest('a')) return;
        const link = document.createElement('a');
        link.href = '?page=plan';
        link.className = 'plan-detail-link';
        link.setAttribute('aria-label', `View details for ${title.textContent}`);
        link.innerHTML = title.innerHTML;
        link.addEventListener('click', () => {
          sessionStorage.setItem('edp-selected-plan-council-url', card.dataset.councilVerificationUrl || '');
          sessionStorage.setItem('edp-selected-plan-reference', card.dataset.planId || '');
        });
        title.replaceWith(link);
      });

      document.querySelectorAll('.council-verification-card-link').forEach((link) => {
        link.addEventListener('click', () => {
          const card = link.closest('.plan-card');
          sessionStorage.setItem('edp-selected-plan-reference', card?.dataset.planId || '');
          sessionStorage.setItem('edp-selected-plan-council-url', card?.dataset.councilVerificationUrl || '');
        });
      });

      document.querySelectorAll('.quick-buy').forEach((button) => {
        button.addEventListener('click', () => {
          openPurchaseDialog({
            name: button.dataset.plan,
            price: button.dataset.price,
          });
        });
      });

      document.getElementById('close-purchase-dialog').addEventListener('click', () => {
        purchaseDialog.close();
      });

      function normalizeZambiaMobileNumber(value) {
        const trimmedValue = value.trim();
        if (!trimmedValue.startsWith('+260')) {
          return '';
        }
        const digitsOnly = trimmedValue.replace(/\D/g, '');
        return digitsOnly.startsWith('260') ? `0${digitsOnly.slice(3)}` : '';
      }

      function updateContinuePaymentAvailability() {
        const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
        if (!paymentMethod) {
          continuePaymentButton.disabled = true;
          paymentStatus.textContent = '';
          return;
        }

        const prefixRule = mobileMoneyPrefixRules[paymentMethod.value];
        if (!prefixRule) {
          continuePaymentButton.disabled = false;
          paymentStatus.textContent = '';
          return;
        }

        const nationalNumber = normalizeZambiaMobileNumber(mobileMoneyNumberInput.value);
        const prefixMatches = prefixRule.prefixes.some((prefix) => nationalNumber.startsWith(prefix));
        const isValid = nationalNumber.length === 10 && prefixMatches;
        continuePaymentButton.disabled = !isValid;
        mobileMoneyNumberHint.textContent = '';
        paymentStatus.textContent = '';
      }

      document.querySelectorAll('input[name="payment-method"]').forEach((paymentInput) => {
        paymentInput.addEventListener('change', () => {
          const prefixRule = mobileMoneyPrefixRules[paymentInput.value];
          const isMobileMoney = Boolean(prefixRule);
          mobileMoneyNumberField.hidden = !isMobileMoney;
          if (isMobileMoney) {
            mobileMoneyNumberHint.textContent = '';
            mobileMoneyNumberInput.focus();
          }
          updateContinuePaymentAvailability();
        });
      });

      mobileMoneyNumberInput.addEventListener('input', () => {
        mobileMoneyNumberInput.value = `+260${mobileMoneyNumberInput.value.slice(4).replace(/[^0-9]/g, '')}`;
        mobileMoneyNumberInput.value = mobileMoneyNumberInput.value.slice(0, 13);
        updateContinuePaymentAvailability();
      });

      mobileMoneyNumberInput.addEventListener('keydown', (event) => {
        if ((event.key === 'Backspace' || event.key === 'Delete') && mobileMoneyNumberInput.selectionStart <= 4) {
          event.preventDefault();
        }
      });

      mobileMoneyNumberInput.addEventListener('focus', () => {
        if (mobileMoneyNumberInput.selectionStart < 4) {
          mobileMoneyNumberInput.setSelectionRange(4, 4);
        }
      });

      continuePaymentButton.addEventListener('click', async () => {
        const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
        if (!paymentMethod || !selectedPlan) {
          paymentStatus.textContent = '';
          return;
        }

        const prefixRule = mobileMoneyPrefixRules[paymentMethod.value];
        const isMobileMoney = Boolean(prefixRule);
        const mobileMoneyNumber = mobileMoneyNumberInput.value.trim();
        const nationalNumber = normalizeZambiaMobileNumber(mobileMoneyNumber);

        if (isMobileMoney && (nationalNumber.length !== 10 || !prefixRule.prefixes.some((prefix) => nationalNumber.startsWith(prefix)))) {
          paymentStatus.textContent = '';
          mobileMoneyNumberHint.textContent = '';
          mobileMoneyNumberField.hidden = false;
          mobileMoneyNumberInput.focus();
          return;
        }

        const mobileMoneyDetails = isMobileMoney ? ` Mobile money number: ${mobileMoneyNumber}.` : '';
        const message = `Hello, I would like to buy ${selectedPlan.name} for ${selectedPlan.price}. My preferred payment method is ${paymentMethod.value}.${mobileMoneyDetails}`;
        const whatsappWindow = window.open('about:blank', '_blank');
        if (whatsappWindow) {
          whatsappWindow.opener = null;
        }

        if (edpSupabase) {
          if (!currentAuthUser) {
            whatsappWindow?.close();
            paymentStatus.textContent = 'Sign in before placing an online purchase request.';
            return;
          }
          const amount = Number(selectedPlan.amount ?? String(selectedPlan.price).replace(/[^\d.]/g, ''));
          if (!Number.isFinite(amount) || amount <= 0) {
            whatsappWindow?.close();
            paymentStatus.textContent = 'This plan has an invalid price and cannot be purchased online.';
            return;
          }
          const sellerAmount = Math.round(amount * 0.8 * 100) / 100;
          const platformAmount = Number((amount - sellerAmount).toFixed(2));
          const { data: purchase, error } = await edpSupabase.from('purchases').insert({
            buyer_id: currentAuthUser.id,
            listing_id: selectedPlan.listingId,
            plan_title: selectedPlan.name,
            amount,
            payment_method: paymentMethod.value,
            seller_amount: sellerAmount,
            platform_amount: platformAmount,
            status: 'pending',
          }).select('id, listing_id, plan_title, amount, status, payment_method, created_at').single();
          if (error) {
            whatsappWindow?.close();
            console.error('Could not create the purchase request.', error);
            paymentStatus.textContent = 'Your purchase request could not be saved. Please try again.';
            return;
          }
          savedPurchases.unshift({
            id: purchase.id,
            listingId: purchase.listing_id,
            plan: purchase.plan_title,
            amount: `K ${Number(purchase.amount).toLocaleString('en-GB', { maximumFractionDigits: 2 })}`,
            status: purchase.status,
            paymentMethod: purchase.payment_method,
            createdAt: purchase.created_at,
          });
          updateAccountDashboard();
          renderAccountDetailPages();
        }

        const whatsappUrl = new URL('https://wa.me/260774613994');
        whatsappUrl.searchParams.set('text', message);
        if (whatsappWindow) {
          whatsappWindow.location.replace(whatsappUrl.toString());
        } else {
          const whatsappLink = document.createElement('a');
          whatsappLink.href = whatsappUrl.toString();
          whatsappLink.target = '_blank';
          whatsappLink.rel = 'noopener noreferrer';
          whatsappLink.textContent = 'Open WhatsApp to send your request';
          paymentStatus.replaceChildren(
            document.createTextNode('Your request is saved. '),
            whatsappLink,
          );
        }
        continuePaymentButton.hidden = true;
        if (whatsappWindow) {
          paymentStatus.textContent = edpSupabase
            ? 'Request sent. Your purchase will remain pending until our team verifies payment; downloads stay locked until then.'
            : 'Request sent via WhatsApp. This local demo does not record orders or unlock plan files.';
        }
      });

      async function downloadCompletedPurchase(purchase, statusElement) {
        if (!edpSupabase || !currentAuthUser || purchase.status !== 'completed' || !purchase.listingId) {
          statusElement.textContent = 'Only confirmed online purchases can access plan files.';
          return;
        }

        statusElement.textContent = 'Checking purchase and preparing secure downloads...';
        try {
          const { data: confirmedPurchase, error: purchaseError } = await edpSupabase.from('purchases')
            .select('id, listing_id, status')
            .eq('id', purchase.id)
            .eq('buyer_id', currentAuthUser.id)
            .eq('status', 'completed')
            .single();
          if (purchaseError) {
            throw purchaseError;
          }
          const { data: listing, error: listingError } = await edpSupabase.from('listings')
            .select('plan_file_urls')
            .eq('id', confirmedPurchase.listing_id)
            .eq('verification_status', 'verified')
            .single();
          if (listingError) {
            throw listingError;
          }
          const filePaths = Array.isArray(listing.plan_file_urls) ? listing.plan_file_urls : [];
          if (!filePaths.length) {
            statusElement.textContent = 'No plan files are attached to this listing yet.';
            return;
          }

          for (const filePath of filePaths) {
            const { data, error } = await edpSupabase.storage.from('plan-files').createSignedUrl(filePath, 60);
            if (error) {
              throw error;
            }
            const link = document.createElement('a');
            link.href = data.signedUrl;
            link.download = filePath.split('/').pop() || 'house-plan-file';
            link.rel = 'noopener';
            document.body.appendChild(link);
            link.click();
            link.remove();
          }
          statusElement.textContent = 'Secure plan downloads started.';
        } catch (error) {
          console.error('Could not prepare the purchased plan files.', error);
          statusElement.textContent = 'Downloads are unavailable. Contact support with your purchase receipt.';
        }
      }

      const profilePhotoInput = document.getElementById('profile-photo-input');
      const profilePhotoPreview = document.getElementById('profile-photo-preview');
      profilePhotoInput?.addEventListener('change', async () => {
        const file = profilePhotoInput.files?.[0];
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
          document.getElementById('profile-settings-status').textContent = 'Choose a JPG, PNG, or WebP image.';
          profilePhotoInput.value = '';
          return;
        }

        if (file.size > 8 * 1024 * 1024) {
          document.getElementById('profile-settings-status').textContent = 'Choose a profile photo smaller than 8 MB.';
          profilePhotoInput.value = '';
          return;
        }

        try {
          const imageData = await createListingImageData(file);
          profilePhotoPreview.innerHTML = `<img src="${imageData}" alt="Profile photo preview" />`;
          localStorage.setItem('edp-profile-photo', imageData);
          document.getElementById('profile-settings-status').textContent = 'Profile photo updated.';
        } catch (error) {
          document.getElementById('profile-settings-status').textContent = 'The profile photo could not be opened. Try another image.';
        }
      });

      const savedProfilePhoto = (() => {
        try { return localStorage.getItem('edp-profile-photo'); } catch { return null; }
      })();
      if (savedProfilePhoto && profilePhotoPreview) {
        profilePhotoPreview.innerHTML = `<img src="${savedProfilePhoto}" alt="Profile photo preview" />`;
      }

      const profilePhoneCountry = document.getElementById('profile-phone-country');
      const profilePhoneInput = document.getElementById('profile-phone');
      const profileEmailInput = document.getElementById('profile-email');
      const profileFirstNameInput = document.getElementById('profile-first-name');
      const profileLastNameInput = document.getElementById('profile-last-name');

      if (profilePhoneCountry && registerProfileFields.phoneCountryCode) {
        profilePhoneCountry.replaceChildren(...Array.from(registerProfileFields.phoneCountryCode.children).map((group) => group.cloneNode(true)));
      }

      if (savedProfile) {
        if (profileFirstNameInput) profileFirstNameInput.value = savedProfile.firstName || '';
        if (profileLastNameInput) profileLastNameInput.value = savedProfile.lastName || '';
        if (profileEmailInput) profileEmailInput.value = savedProfile.email || '';
        if (profilePhoneCountry) {
          profilePhoneCountry.value = savedProfile.phoneCountryCode || '+260';
        }
        if (profilePhoneInput) {
          profilePhoneInput.value = savedProfile.phone
            ? String(savedProfile.phone).replace(savedProfile.phoneCountryCode || '', '').replace(/^[\s()-]+/, '')
            : '';
        }
      }

      document.getElementById('profile-settings-form')?.addEventListener('submit', (event) => {
        event.preventDefault();
        const phoneCountryCode = profilePhoneCountry?.value || '+260';
        const phone = profilePhoneInput?.value.trim() || '';

        savedProfile = {
          ...(savedProfile && typeof savedProfile === 'object' ? savedProfile : {}),
          firstName: profileFirstNameInput?.value.trim() || '',
          lastName: profileLastNameInput?.value.trim() || '',
          phoneCountryCode,
          phone,
          email: profileEmailInput?.value.trim() || '',
        };

        try {
          localStorage.setItem('edp-account-profile', JSON.stringify(savedProfile));
          document.getElementById('profile-settings-status').textContent = 'Profile settings saved on this browser.';
        } catch {
          document.getElementById('profile-settings-status').textContent = 'Profile settings could not be saved in this browser.';
        }
      });

      const openProfilePhotoEditor = () => {
        document.querySelector('.account-menu-item[data-account-view="profile"]')?.click();
        window.setTimeout(() => {
          document.getElementById('profile-photo-input')?.focus();
        }, 120);
      };

      document.getElementById('account-avatar-edit')?.addEventListener('click', openProfilePhotoEditor);
      document.getElementById('account-photo-edit-link')?.addEventListener('click', openProfilePhotoEditor);

      document.querySelectorAll('.account-menu-item[data-account-view]').forEach((menuItem) => {
        menuItem.addEventListener('click', () => {
          document.querySelectorAll('.account-menu-item[data-account-view]').forEach((item) => item.classList.remove('active'));
          menuItem.classList.add('active');

          const view = menuItem.dataset.accountView;

          if (view === 'saved') {
            sessionStorage.setItem('edp-open-saved-plans', 'true');
            window.location.href = '?page=marketplace#plans';
            return;
          }

          if (view === 'listings') {
            window.location.href = '?page=upload';
            return;
          }

          if (view === 'purchases') {
            window.location.href = '?page=marketplace#plans';
            return;
          }

          if (view === 'overview' || view === 'profile') {
            accountSection.hidden = false;
            accountSection.classList.add('visible');
            accountSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            const overview = document.getElementById('account-overview');
            const profilePanel = document.getElementById('profile-settings-panel');
            if (view === 'profile') {
              if (overview) overview.hidden = true;
              cards.forEach((card) => {
                card.hidden = true;
              });
              if (authTabs) authTabs.hidden = true;
              if (profilePanel) {
                profilePanel.hidden = false;
                profilePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            } else {
              if (overview) overview.hidden = false;
              if (profilePanel) profilePanel.hidden = true;
            }
            return;
          }

          if (view === 'wallet' || view === 'receipts') {
            accountSection.hidden = false;
            accountSection.classList.add('visible');
            accountSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const statusTarget = view === 'wallet'
              ? 'Your mobile-money wallet is managed through WhatsApp payment support.'
              : 'Purchase receipts are available after payment confirmation.';

            registerStatus.textContent = statusTarget;
          }
        });
      });

      accountTriggers.forEach((accountTrigger) => {
        accountTrigger.addEventListener('click', (event) => {
          event.preventDefault();
          accountSection.hidden = false;
          accountSection.classList.add('visible');
          accountSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
          tabs.forEach((item) => item.classList.remove('active'));
          cards.forEach((card) => card.classList.remove('active'));

          tab.classList.add('active');
          cards[index].classList.add('active');
        });
      });

      document.getElementById('show-login-card')?.addEventListener('click', () => {
        cards.forEach((card) => card.classList.remove('active'));
        cards[1]?.classList.add('active');
        cards[1]?.querySelector('input')?.focus();
      });

      document.getElementById('show-register-card')?.addEventListener('click', () => {
        cards.forEach((card) => card.classList.remove('active'));
        cards[0]?.classList.add('active');
        cards[0]?.querySelector('input')?.focus();
      });

      function formatFileSize(bytes) {
        if (bytes === 0) return '0 KB';
        const kb = bytes / 1024;
        if (kb < 1024) return `${Math.round(kb)} KB`;
        return `${(kb / 1024).toFixed(1)} MB`;
      }

      function readFileAsDataUrl(file) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error(`Could not read ${file.name}.`));
          reader.readAsDataURL(file);
        });
      }

      async function createListingImageData(imageFile) {
        const image = typeof createImageBitmap === 'function'
          ? await createImageBitmap(imageFile)
          : await loadListingImage(imageFile);
        const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext('2d');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        if (typeof image.close === 'function') {
          image.close();
        }
        return canvas.toDataURL('image/jpeg', 0.82);
      }

      async function createListingImageBlob(imageFile) {
        const image = typeof createImageBitmap === 'function'
          ? await createImageBitmap(imageFile)
          : await loadListingImage(imageFile);
        const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext('2d');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        if (typeof image.close === 'function') {
          image.close();
        }
        return new Promise((resolve, reject) => {
          canvas.toBlob((blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('The listing image could not be compressed.'));
            }
          }, 'image/jpeg', 0.82);
        });
      }

      function loadListingImage(imageFile) {
        return new Promise((resolve, reject) => {
          const image = new Image();
          const objectUrl = URL.createObjectURL(imageFile);
          image.onload = () => {
            URL.revokeObjectURL(objectUrl);
            resolve(image);
          };
          image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error('The selected image could not be decoded.'));
          };
          image.src = objectUrl;
        });
      }

      function addUploadedPlanPreview(listing, refresh = true) {
        const card = document.createElement('article');
        card.className = 'plan-card uploaded-plan-preview';
        if (listing.isRemote) {
          card.dataset.remotePlan = 'true';
        }
        const productType = productTypeLabels.has(listing.productType) ? listing.productType : 'residential';
        const style = styleLabels.has(listing.style) ? listing.style : '';
        card.dataset.planTitle = listing.title;
        card.dataset.planId = listing.id;
        card.dataset.productType = productType;
        card.dataset.style = style;
        card.dataset.bedrooms = listing.bedrooms;
        card.dataset.price = listing.price;
        card.dataset.floors = listing.floors;
        card.dataset.councilVerificationUrl = listing.councilVerificationUrl || '';

        const photo = document.createElement('div');
        photo.className = 'plan-photo uploaded-plan-photo';

        const houseImage = document.createElement('img');
        houseImage.src = listing.imageData;
        houseImage.alt = listing.title;
        houseImage.loading = 'lazy';
        houseImage.decoding = 'async';

        const badge = document.createElement('span');
        badge.className = 'plan-badge';
        badge.textContent = listing.isRemote ? 'Online listing' : 'New listing';

        if (listing.verificationStatus === 'verified') {
          const quickBuyButton = document.createElement('button');
          quickBuyButton.className = 'quick-buy';
          quickBuyButton.type = 'button';
          quickBuyButton.textContent = 'Quick Buy';
          quickBuyButton.addEventListener('click', () => {
            openPurchaseDialog({
              name: listing.title,
              price: `K ${listing.price.toLocaleString('en-GB', { maximumFractionDigits: 2 })}`,
              amount: Number(listing.price),
              listingId: listing.isRemote ? listing.id : null,
            });
          });
          photo.append(houseImage, badge, quickBuyButton);
        } else {
          const quickBuyDisabled = document.createElement('button');
          quickBuyDisabled.className = 'quick-buy';
          quickBuyDisabled.type = 'button';
          quickBuyDisabled.textContent = 'Quick Buy unavailable';
          quickBuyDisabled.disabled = true;
          photo.append(houseImage, badge, quickBuyDisabled);
        }

        const body = document.createElement('div');
        body.className = 'plan-body';

        const title = document.createElement('h3');
        title.className = 'plan-title';
        const titleLink = document.createElement('a');
        titleLink.href = '?page=plan';
        titleLink.className = 'plan-detail-link';
        titleLink.setAttribute('aria-label', `View details for ${listing.title}`);
        titleLink.textContent = listing.title;
        titleLink.addEventListener('click', () => {
          sessionStorage.setItem('edp-selected-plan-reference', listing.id || '');
          sessionStorage.setItem('edp-selected-plan-council-url', listing.councilVerificationUrl || '');
        });
        title.appendChild(titleLink);


        let councilLink = null;
        if (listing.councilVerificationUrl) {
          let councilUrl = '';
          try {
            const parsedUrl = new URL(listing.councilVerificationUrl);
            if (['http:', 'https:'].includes(parsedUrl.protocol)) {
              councilUrl = parsedUrl.toString();
            }
          } catch {
            councilUrl = '';
          }

          if (councilUrl) {
            councilLink = document.createElement('a');
            councilLink.className = 'council-verification-card-link';
            councilLink.href = councilUrl;
            councilLink.target = '_blank';
            councilLink.rel = 'noopener noreferrer';
            councilLink.textContent = 'Verify with council';
            councilLink.addEventListener('click', () => {
              sessionStorage.setItem('edp-selected-plan-reference', listing.id || '');
              sessionStorage.setItem('edp-selected-plan-council-url', councilUrl);
            });
          }
        }

        const productTypeBadge = document.createElement('span');
        productTypeBadge.className = 'product-type-badge';
        productTypeBadge.textContent = productTypeLabels.get(productType);

        const planActions = document.createElement('div');
        planActions.className = 'plan-action-buttons';
        [
          ['favorite', 'Save plan'],
          ['compare', 'Add to compare'],
        ].forEach(([action, label]) => {
          const button = document.createElement('button');
          button.className = 'plan-action-button';
          button.type = 'button';
          button.dataset.planAction = action;
          button.setAttribute('aria-pressed', 'false');
          button.textContent = label;
          planActions.appendChild(button);
        });

        const description = document.createElement('p');
        description.className = 'plan-description';
        description.textContent = listing.description;

        const priceRow = document.createElement('div');
        priceRow.className = 'plan-price-row';

        const price = document.createElement('span');
        price.className = 'plan-price';
        price.textContent = `From K ${listing.price.toLocaleString('en-GB', { maximumFractionDigits: 2 })}`;

        const status = document.createElement('span');
        status.className = 'plan-format';
        status.textContent = listing.formats.join(' + ');

        const rating = document.createElement('div');
        rating.className = 'plan-rating';
        rating.dataset.ratingId = listing.id;
        rating.setAttribute('role', 'group');
        rating.setAttribute('aria-label', `Rate ${listing.title}`);
        priceRow.append(price, rating, status);
        initialisePlanRating(rating);

        const ownerActions = document.createElement('div');
        ownerActions.className = 'uploaded-plan-owner-actions';
        ownerActions.hidden = Boolean(listing.isRemote);

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-plan-button';
        deleteButton.type = 'button';
        deleteButton.setAttribute('aria-label', `Delete listing ${listing.title}`);
        deleteButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="m19 6-1 14H6L5 6"></path><path d="M10 11v5M14 11v5"></path></svg><span>Delete listing</span>';
        deleteButton.addEventListener('click', async () => {
          if (!window.confirm(`Delete your listing “${listing.title}” from this browser?`)) {
            return;
          }

          savedUploadedPlans = savedUploadedPlans.filter((savedListing) => savedListing.id !== listing.id);
          try {
            localStorage.setItem('edp-uploaded-plans', JSON.stringify(savedUploadedPlans));
          } catch {
            // The card is still removed for this page view if storage is unavailable.
          }
          card.remove();
          await removePlanFromCollections(listing.id);
          updateProductTypeCounts();
          applyPlanFilters();
        });
        if (!listing.isRemote) {
          ownerActions.appendChild(deleteButton);
        }

        const specs = document.createElement('div');
        specs.className = 'plan-specs';

        [
          [listing.floors, 'Floors'],
          [listing.bedrooms, 'Bedrooms'],
          [listing.bathrooms, 'Bathrooms'],
          [`${listing.plotLength.toLocaleString('en-GB', { maximumFractionDigits: 2 })} m`, 'Plot length'],
          [`${listing.plotWidth.toLocaleString('en-GB', { maximumFractionDigits: 2 })} m`, 'Plot width'],
          [`${(listing.plotLength * listing.plotWidth).toLocaleString('en-GB', { maximumFractionDigits: 2 })} m²`, 'Plot area'],
        ].forEach(([value, label]) => {
          const spec = document.createElement('div');
          spec.className = 'plan-spec';
          const measurement = document.createElement('strong');
          measurement.textContent = value;
          const caption = document.createElement('span');
          caption.textContent = label;
          spec.append(measurement, caption);
          specs.appendChild(spec);
        });

        body.append(title, productTypeBadge);
        if (councilLink) body.appendChild(councilLink);
        body.append(planActions, description, priceRow, specs, ownerActions);
        card.append(photo, body);
        plansGrid.appendChild(card);
        if (refresh) {
          refreshPlanActionButtons();
          updateProductTypeCounts();
          applyPlanFilters();
        }
        return card;
      }

      async function loadOwnedListings() {
        if (!edpSupabase || !currentAuthUser) {
          sellerListingsSection.hidden = true;
          return;
        }

        sellerListingsSection.hidden = false;
        sellerListingsStatus.textContent = 'Loading your listings...';
        try {
          const { data, error } = await edpSupabase
            .from('listings')
            .select('id, title, price, verification_status, created_at, plan_file_urls')
            .eq('owner_id', currentAuthUser.id)
            .order('created_at', { ascending: false })
            .range(0, 999);
          if (error) {
            throw error;
          }

          ownedRemoteListings = Array.isArray(data) ? data : [];
          sellerListingsList.replaceChildren();
          if (!ownedRemoteListings.length) {
            sellerListingsStatus.textContent = 'You have not submitted any plans yet.';
          } else {
            sellerListingsStatus.textContent = `${ownedRemoteListings.length} ${ownedRemoteListings.length === 1 ? 'listing' : 'listings'}.`;
            ownedRemoteListings.forEach((listing) => {
              const row = document.createElement('article');
              row.className = 'seller-listing-row';
              const details = document.createElement('div');
              const title = document.createElement('strong');
              title.textContent = listing.title;
              const status = document.createElement('small');
              status.textContent = `K ${Number(listing.price).toLocaleString('en-GB', { maximumFractionDigits: 2 })}`;
              details.append(title, status);

              const deleteButton = document.createElement('button');
              deleteButton.type = 'button';
              deleteButton.textContent = 'Delete';
              deleteButton.setAttribute('aria-label', `Delete ${listing.title}`);
              deleteButton.addEventListener('click', async () => {
                if (!window.confirm(`Delete “${listing.title}” and its uploaded files?`)) {
                  return;
                }

                deleteButton.disabled = true;
                try {
                  const planPaths = Array.isArray(listing.plan_file_urls) ? listing.plan_file_urls : [];
                  if (planPaths.length) {
                    const { error: fileError } = await edpSupabase.storage.from('plan-files').remove(planPaths);
                    if (fileError) {
                      throw fileError;
                    }
                  }
                  const { error: imageError } = await edpSupabase.storage.from('listing-images')
                    .remove([`${currentAuthUser.id}/${listing.id}.jpg`]);
                  if (imageError) {
                    throw imageError;
                  }
                  const { error: deleteError } = await edpSupabase.from('listings')
                    .delete().eq('id', listing.id).eq('owner_id', currentAuthUser.id);
                  if (deleteError) {
                    throw deleteError;
                  }
                  await loadOwnedListings();
                  updateAccountDashboard();
                } catch (error) {
                  console.error('Could not delete the listing.', error);
                  sellerListingsStatus.textContent = 'Could not delete this listing. Please try again.';
                  deleteButton.disabled = false;
                }
              });

              row.append(details, deleteButton);
              sellerListingsList.appendChild(row);
            });
          }
          updateAccountDashboard();
        } catch (error) {
          console.error('Could not load your listings.', error);
          sellerListingsStatus.textContent = 'Your listings could not be loaded. Please try again.';
        }
      }

      savedUploadedPlans.forEach((listing) => addUploadedPlanPreview(listing, false));
      refreshPlanActionButtons();
      updateProductTypeCounts();
      applyPlanFilters();

      const remoteListingsPageSize = 12;
      let remoteListingsCursor = null;
      let remoteListingsLoaded = 0;
      let remoteListingsHasMore = true;
      let remoteListingsLoading = false;
      let remoteListingsRequestVersion = 0;
      let remoteListingsFilterTimer = null;

      function createRemoteListingsQuery() {
        let query = edpSupabase
          .from('listings')
          .select('id, title, product_type, style, price, floors, bedrooms, bathrooms, plot_length, plot_width, description, council_verification_url, image_url, formats, verification_status, created_at')
          .eq('verification_status', 'verified');

        const searchValue = planSearchInput.value.trim();
        const bedroomQuery = planBedroomsInput.value.trim();
        const selectedProductTypes = productTypeCheckboxes
          .filter((checkbox) => checkbox.checked)
          .map((checkbox) => checkbox.value);
        let remoteSearchConditions = [];

        if (searchValue) {
          const safeSearchValue = searchValue.replace(/[^a-zA-Z0-9 _-]/g, '').trim();
          if (!safeSearchValue) {
            remoteSearchConditions = ['id.eq.00000000-0000-0000-0000-000000000000'];
          } else {
            remoteSearchConditions = [
              `title.ilike.%${safeSearchValue}%`,
              `style.ilike.%${safeSearchValue}%`,
            ];
            if (/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(safeSearchValue)) {
              remoteSearchConditions.push(`id.eq.${safeSearchValue}`);
            }
          }
        }
        if (bedroomQuery) {
          query = query.eq('bedrooms', /^\d+$/.test(bedroomQuery) ? Number(bedroomQuery) : -1);
        }
        if (planPriceSelect.value === 'under-2000') {
          query = query.lt('price', 2000);
        } else if (planPriceSelect.value === '2000-2500') {
          query = query.gte('price', 2000).lte('price', 2500);
        } else if (planPriceSelect.value === '2500-plus') {
          query = query.gte('price', 2500);
        }
        if (planFloorsSelect.value) {
          query = query.eq('floors', Number(planFloorsSelect.value));
        }
        if (planStyleSelect.value) {
          query = query.eq('style', planStyleSelect.value);
        }
        if (selectedProductTypes.length) {
          query = query.in('product_type', selectedProductTypes);
        }
        if (showingSavedPlans) {
          const onlineSavedPlanIds = [...savedPlanIds].filter((planId) => /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(planId));
          if (!onlineSavedPlanIds.length) {
            return null;
          }
          query = query.in('id', onlineSavedPlanIds);
        }

        if (remoteListingsCursor) {
          const beforeCursor = `created_at.lt.${remoteListingsCursor.createdAt}`;
          const sameTimestampBeforeId = `and(created_at.eq.${remoteListingsCursor.createdAt},id.lt.${remoteListingsCursor.id})`;
          if (remoteSearchConditions.length) {
            const searchGroup = `or(${remoteSearchConditions.join(',')})`;
            query = query.or(`and(${beforeCursor},${searchGroup}),and(${sameTimestampBeforeId},${searchGroup})`);
          } else {
            query = query.or(`${beforeCursor},${sameTimestampBeforeId}`);
          }
        } else if (remoteSearchConditions.length) {
          query = query.or(remoteSearchConditions.join(','));
        }
        return query
          .order('created_at', { ascending: false })
          .order('id', { ascending: false })
          .limit(currentPage === 'featured' ? 6 : remoteListingsPageSize);
      }

      async function loadRemoteListingsPage(requestVersion = remoteListingsRequestVersion) {
        if (!edpSupabase || remoteListingsLoading || !remoteListingsHasMore) {
          return;
        }

        remoteListingsLoading = true;
        loadMorePlansButton.disabled = true;
        loadMorePlansButton.textContent = 'Loading plans...';
        plansGrid.setAttribute('aria-busy', 'true');
        plansLoadStatus.textContent = '';

        try {
          const query = createRemoteListingsQuery();
          if (!query) {
            remoteListingsHasMore = false;
            plansLoadStatus.textContent = 'No saved online plans to show.';
            loadMorePlansButton.hidden = true;
            return;
          }

          const { data, error } = await query;
          if (requestVersion !== remoteListingsRequestVersion) {
            return;
          }
          if (error) {
            throw error;
          }

          const listings = Array.isArray(data) ? data : [];
          listings.forEach((row) => addUploadedPlanPreview({
            id: row.id,
            title: row.title,
            productType: row.product_type,
            style: row.style,
            price: Number(row.price),
            floors: Number(row.floors),
            bedrooms: Number(row.bedrooms),
            bathrooms: Number(row.bathrooms),
            plotLength: Number(row.plot_length) || 0,
            plotWidth: Number(row.plot_width) || 0,
            description: row.description || '',
            councilVerificationUrl: row.council_verification_url || '',
            imageData: row.image_url || '',
            formats: Array.isArray(row.formats) ? row.formats : [],
            planFiles: [],
            verificationStatus: row.verification_status,
            isRemote: true,
          }, false));

          const lastListing = listings[listings.length - 1];
          if (lastListing) {
            remoteListingsCursor = {
              createdAt: lastListing.created_at,
              id: lastListing.id,
            };
          }
          remoteListingsLoaded += listings.length;
          remoteListingsHasMore = listings.length === remoteListingsPageSize;
          updateProductTypeCounts();
          refreshPlanActionButtons();
          applyPlanFilters();
          plansLoadStatus.textContent = listings.length
            ? `Loaded ${remoteListingsLoaded} online plans.`
            : remoteListingsLoaded
              ? `All ${remoteListingsLoaded} matching online plans are loaded.`
              : 'No online plans match these filters.';
          loadMorePlansButton.hidden = currentPage === 'featured' ? true : !remoteListingsHasMore;
          loadMorePlansButton.textContent = 'Load more plans';
        } catch (error) {
          console.error('Could not load online house plans.', error);
          plansLoadStatus.textContent = 'Online plans could not be loaded. Try again.';
          loadMorePlansButton.hidden = false;
          loadMorePlansButton.textContent = 'Retry loading plans';
        } finally {
          if (requestVersion === remoteListingsRequestVersion) {
            remoteListingsLoading = false;
            loadMorePlansButton.disabled = false;
            plansGrid.removeAttribute('aria-busy');
          }
        }
      }

      function refreshRemoteListings() {
        if (!edpSupabase || !['marketplace', 'featured'].includes(currentPage)) {
          return;
        }

        remoteListingsRequestVersion += 1;
        remoteListingsLoading = false;
        remoteListingsCursor = null;
        remoteListingsLoaded = 0;
        remoteListingsHasMore = true;
        plansGrid.querySelectorAll('[data-remote-plan="true"]').forEach((card) => card.remove());
        loadMorePlansButton.hidden = false;
        loadMorePlansButton.disabled = false;
        loadMorePlansButton.textContent = 'Load more plans';
        loadRemoteListingsPage();
      }

      function scheduleRemoteListingsRefresh() {
        if (!edpSupabase) {
          return;
        }
        window.clearTimeout(remoteListingsFilterTimer);
        remoteListingsFilterTimer = window.setTimeout(refreshRemoteListings, 250);
      }

      loadMorePlansButton.addEventListener('click', () => loadRemoteListingsPage());
      if (edpSupabase && ['marketplace', 'featured'].includes(currentPage)) {
        plansGrid.querySelectorAll('.plan-card:not([data-remote-plan="true"])').forEach((card) => card.remove());
        updateProductTypeCounts();
        plansPagination.hidden = false;
        loadRemoteListingsPage();
      }

      function renderFiles(fileArray) {
        fileList.innerHTML = '';
        uploadProgressWrap.hidden = fileArray.length === 0;
        uploadSubmit.hidden = fileArray.length === 0;
        uploadProgress.style.width = '0%';
        uploadProgressLabel.textContent = '0% uploaded';

        if (!fileArray.length) {
          return;
        }

        fileArray.forEach((file) => {
          const item = document.createElement('div');
          item.className = 'upload-file-item';

          const fileName = document.createElement('div');
          fileName.className = 'file-name';
          fileName.innerHTML = `<span class="file-type">${file.name.split('.').pop().toUpperCase().slice(0, 3)}</span>${file.name}`;

          const actions = document.createElement('div');
          actions.className = 'upload-file-actions';

          const size = document.createElement('span');
          size.className = 'file-size';
          size.textContent = formatFileSize(file.size);

          const removeButton = document.createElement('button');
          removeButton.type = 'button';
          removeButton.className = 'remove-file';
          removeButton.textContent = '×';
          removeButton.title = 'Remove file';
          removeButton.addEventListener('click', () => {
            const remainingFiles = Array.from(uploadInput.files).filter((f) => f !== file);
            const dataTransfer = new DataTransfer();
            remainingFiles.forEach((f) => dataTransfer.items.add(f));
            uploadInput.files = dataTransfer.files;
            renderFiles(Array.from(uploadInput.files));
          });

          actions.appendChild(size);
          actions.appendChild(removeButton);
          item.appendChild(fileName);
          item.appendChild(actions);
          fileList.appendChild(item);
        });

      }

      uploadInput.addEventListener('change', (event) => {
        submitUploadButton.disabled = false;
        renderFiles(Array.from(event.target.files));
      });

      listingImageInput.addEventListener('change', () => {
        submitUploadButton.disabled = false;
        if (listingPhotoObjectUrl) {
          URL.revokeObjectURL(listingPhotoObjectUrl);
          listingPhotoObjectUrl = null;
        }

        const imageFile = listingImageInput.files[0];
        if (!imageFile || !imageFile.type.startsWith('image/')) {
          listingPhotoPreviewWrap.hidden = true;
          listingPhotoName.textContent = 'Choose the house photo';
          return;
        }

        listingPhotoObjectUrl = URL.createObjectURL(imageFile);
        listingPhotoPreview.src = listingPhotoObjectUrl;
        listingPhotoPreviewWrap.hidden = false;
        listingPhotoName.textContent = imageFile.name;
      });

      [listingTitleInput, listingPriceInput, listingFloorsInput, listingBedroomsInput, listingBathroomsInput, plotLengthInput, plotWidthInput, listingDescriptionInput].forEach((input) => {
        input.addEventListener('input', () => {
          submitUploadButton.disabled = false;
        });
      });
      [listingProductTypeInput, listingStyleInput].forEach((select) => {
        select.addEventListener('change', () => {
          submitUploadButton.disabled = false;
        });
      });

      ['dragenter', 'dragover'].forEach((eventName) => {
        uploadCard.addEventListener(eventName, (event) => {
          event.preventDefault();
          uploadCard.style.borderColor = 'rgba(199, 111, 61, 0.8)';
          uploadCard.style.background = 'rgba(199, 111, 61, 0.08)';
        });
      });

      ['dragleave', 'drop'].forEach((eventName) => {
        uploadCard.addEventListener(eventName, (event) => {
          event.preventDefault();
          uploadCard.style.borderColor = 'rgba(199, 111, 61, 0.4)';
          uploadCard.style.background = 'linear-gradient(180deg, rgba(199, 111, 61, 0.04), rgba(199, 111, 61, 0.01))';
        });
      });

      uploadCard.addEventListener('drop', (event) => {
        const droppedFiles = Array.from(event.dataTransfer.files);
        uploadInput.files = event.dataTransfer.files;
        renderFiles(droppedFiles);
      });

      submitUploadButton.addEventListener('click', () => {
        if (!edpSupabase && !isLocalDemo) {
          uploadProgressWrap.hidden = false;
          uploadProgressLabel.textContent = 'Online listings are unavailable until the account service is configured.';
          return;
        }
        const files = Array.from(uploadInput.files || []);
        if (!files.length) {
          uploadProgressWrap.hidden = false;
          uploadProgressLabel.textContent = 'Choose at least one PDF, DWG, or DXF plan file.';
          return;
        }

        const imageFile = listingImageInput.files[0];
        if (!imageFile || !imageFile.type.startsWith('image/')) {
          uploadProgressLabel.textContent = 'Choose a photo of the house for the listing.';
          listingImageInput.focus();
          return;
        }

        const requiredFields = [listingTitleInput, listingProductTypeInput, listingStyleInput, listingPriceInput, listingFloorsInput, listingBedroomsInput, listingBathroomsInput, plotLengthInput, plotWidthInput, listingDescriptionInput];
        const invalidField = requiredFields.find((input) => !input.value.trim() || !input.checkValidity());
        if (invalidField) {
          uploadProgressLabel.textContent = 'Complete all plan details before submitting.';
          invalidField.focus();
          invalidField.reportValidity();
          return;
        }

        const listing = {
          id: `upload-${Date.now()}`,
          title: listingTitleInput.value.trim(),
          productType: listingProductTypeInput.value,
          style: listingStyleInput.value,
          price: Number(listingPriceInput.value),
          floors: Number(listingFloorsInput.value),
          bedrooms: Number(listingBedroomsInput.value),
          bathrooms: Number(listingBathroomsInput.value),
          plotLength: Number(plotLengthInput.value),
          plotWidth: Number(plotWidthInput.value),
          description: listingDescriptionInput.value.trim(),
          councilVerificationUrl: listingCouncilVerificationUrlInput?.value.trim() || '',
          formats: [...new Set(files.map((file) => file.name.split('.').pop().toUpperCase()))],
        };

        const completeUpload = async () => {
          if (edpSupabase) {
            if (!currentAuthUser) {
              uploadProgressWrap.hidden = false;
              uploadProgressLabel.textContent = 'Sign in before submitting an online listing.';
              return;
            }

            let createdListingId = '';
            let uploadedImagePath = '';
            const uploadedPlanPaths = [];
            submitUploadButton.disabled = true;
            uploadProgressWrap.hidden = false;
            uploadProgress.style.width = '10%';
            uploadProgressLabel.textContent = 'Submitting your plan for review...';

            try {
              const { data: createdListing, error: createError } = await edpSupabase
                .from('listings')
                .insert({
                  owner_id: currentAuthUser.id,
                  title: listing.title,
                  product_type: listing.productType,
                  style: listing.style,
                  price: listing.price,
                  floors: listing.floors,
                  bedrooms: listing.bedrooms,
                  bathrooms: listing.bathrooms,
                  plot_length: listing.plotLength,
                  plot_width: listing.plotWidth,
                  description: listing.description,
                  council_verification_url: listing.councilVerificationUrl || null,
                  formats: listing.formats,
                  verification_status: 'pending',
                })
                .select('id')
                .single();
              if (createError) {
                throw createError;
              }
              createdListingId = createdListing.id;

              const imageBlob = await createListingImageBlob(imageFile);
              uploadedImagePath = `${currentAuthUser.id}/${createdListingId}.jpg`;
              const { error: imageUploadError } = await edpSupabase.storage
                .from('listing-images')
                .upload(uploadedImagePath, imageBlob, { contentType: 'image/jpeg' });
              if (imageUploadError) {
                throw imageUploadError;
              }
              const { data: publicImage } = edpSupabase.storage
                .from('listing-images')
                .getPublicUrl(uploadedImagePath);

              for (const file of files) {
                const extension = file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
                const planPath = `${currentAuthUser.id}/${createdListingId}/${crypto.randomUUID()}.${extension}`;
                const { error: fileUploadError } = await edpSupabase.storage
                  .from('plan-files')
                  .upload(planPath, file, { contentType: file.type || 'application/octet-stream' });
                if (fileUploadError) {
                  throw fileUploadError;
                }
                uploadedPlanPaths.push(planPath);
              }

              const { error: updateError } = await edpSupabase
                .from('listings')
                .update({ image_url: publicImage.publicUrl, plan_file_urls: uploadedPlanPaths })
                .eq('id', createdListingId)
                .eq('owner_id', currentAuthUser.id);
              if (updateError) {
                throw updateError;
              }

              await loadOwnedListings();
              refreshRemoteListings();
              uploadProgress.style.width = '100%';
              uploadProgressLabel.textContent = 'Plan submitted. It will appear in the marketplace after verification.';
            } catch (error) {
              console.error('Could not submit the online listing.', error);
              if (uploadedPlanPaths.length) {
                await edpSupabase.storage.from('plan-files').remove(uploadedPlanPaths);
              }
              if (uploadedImagePath) {
                await edpSupabase.storage.from('listing-images').remove([uploadedImagePath]);
              }
              if (createdListingId) {
                await edpSupabase.from('listings').delete()
                  .eq('id', createdListingId).eq('owner_id', currentAuthUser.id);
              }
              submitUploadButton.disabled = false;
              uploadProgress.style.width = '0%';
              uploadProgressLabel.textContent = 'The listing could not be uploaded. Check your connection and try again.';
              return;
            }

            uploadInput.value = '';
            renderFiles([]);
            listingFormFields.forEach((input) => {
              input.value = '';
            });
            listingImageInput.value = '';
            if (listingPhotoObjectUrl) {
              URL.revokeObjectURL(listingPhotoObjectUrl);
              listingPhotoObjectUrl = null;
            }
            listingPhotoPreview.removeAttribute('src');
            listingPhotoPreviewWrap.hidden = true;
            listingPhotoName.textContent = 'Choose the house photo';
            submitUploadButton.disabled = true;
            return;
          }

          if (!isLocalDemo) {
            uploadProgressWrap.hidden = false;
            uploadProgressLabel.textContent = 'Online listings are unavailable until the account service is configured.';
            return;
          }

          let uploadMessage = 'Listing added to Featured for this session; browser storage could not save it.';
          try {
            listing.imageData = await createListingImageData(imageFile);
            listing.planFiles = await Promise.all(files.map(async (file) => ({
              name: file.name,
              type: file.type || 'application/octet-stream',
              dataUrl: await readFileAsDataUrl(file),
            })));
            const updatedPlans = [...savedUploadedPlans, listing];
            localStorage.setItem('edp-uploaded-plans', JSON.stringify(updatedPlans));
            savedUploadedPlans = updatedPlans;
            updateAccountDashboard();
            uploadMessage = 'Listing saved in this browser and added to Featured. Online publishing is not connected.';
          } catch {
            listing.imageData = URL.createObjectURL(imageFile);
          }

          addUploadedPlanPreview(listing);
          applyPlanFilters();
          refreshRemoteListings();
          uploadInput.value = '';
          renderFiles([]);
          listingFormFields.forEach((input) => {
            input.value = '';
          });
          listingImageInput.value = '';
          if (listingPhotoObjectUrl) {
            URL.revokeObjectURL(listingPhotoObjectUrl);
            listingPhotoObjectUrl = null;
          }
          listingPhotoPreview.removeAttribute('src');
          listingPhotoPreviewWrap.hidden = true;
          listingPhotoName.textContent = 'Choose the house photo';
          submitUploadButton.disabled = true;
          uploadProgressWrap.hidden = false;
          uploadProgress.style.width = '100%';
          uploadProgressLabel.textContent = uploadMessage;
          preview.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };

        if (edpSupabase) {
          completeUpload();
          return;
        }

        let progress = 0; submitUploadButton.disabled = true;
        const interval = setInterval(() => {
          progress += 20;
          uploadProgress.style.width = `${progress}%`;
          uploadProgressLabel.textContent = `${progress}% uploaded`;

          if (progress >= 100) {
            clearInterval(interval);
            completeUpload();
          }
        }, 250);
      });