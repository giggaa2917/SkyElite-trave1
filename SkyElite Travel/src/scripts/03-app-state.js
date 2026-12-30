    // State Management
    let state = {
      search: '',
      continent: 'ALL',
      country: 'ALL',
      category: 'ALL',
      sort: 'popular',
      onlySaved: false,
      savedIds: JSON.parse(localStorage.getItem(SAVED_STORAGE_KEY) || localStorage.getItem('travly_saved') || '[]')
        .filter(id => CURATED_DESTINATION_IDS.has(id)),
      user: JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || localStorage.getItem('travly_user') || 'null'),
      authMode: 'login',
      detailId: null
    };


