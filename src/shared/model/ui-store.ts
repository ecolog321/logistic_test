import { makeAutoObservable } from 'mobx';

class UiStore {
  mobileFiltersOpen = false;

  constructor() {
    makeAutoObservable(this);
  }

  openMobileFilters() {
    this.mobileFiltersOpen = true;
  }

  closeMobileFilters() {
    this.mobileFiltersOpen = false;
  }

  toggleMobileFilters() {
    this.mobileFiltersOpen = !this.mobileFiltersOpen;
  }
}

export const uiStore = new UiStore();
