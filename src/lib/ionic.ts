import { initialize } from "@ionic/core/components";

import { addIcons } from "ionicons";
import {
  heart,
  logoIonic,
  homeOutline,
  bookOutline,
  barChartOutline,
  add,
  ellipsisHorizontalOutline,
  flagOutline,
  pizzaOutline,
  flameOutline,
  flame,
  footsteps,
  timeOutline,
  pizza,
  chevronForwardOutline,
  barcodeOutline,
  restaurantOutline,
  chatbubbleEllipsesOutline,
} from "ionicons/icons";

addIcons({
  heart,
  logoIonic,
  homeOutline,
  bookOutline,
  barChartOutline,
  add,
  ellipsisHorizontalOutline,
  flagOutline,
  pizzaOutline,
  flameOutline,
  flame,
  footsteps,
  timeOutline,
  pizza,
  chevronForwardOutline,
  barcodeOutline,
  restaurantOutline,
  chatbubbleEllipsesOutline,
});

// layout
import { defineCustomElement as defineIonApp } from "@ionic/core/components/ion-app.js";
import { defineCustomElement as defineIonContent } from "@ionic/core/components/ion-content.js";
import { defineCustomElement as defineIonHeader } from "@ionic/core/components/ion-header.js";
import { defineCustomElement as defineIonFooter } from "@ionic/core/components/ion-footer.js";
import { defineCustomElement as defineIonToolbar } from "@ionic/core/components/ion-toolbar.js";
import { defineCustomElement as defineIonTitle } from "@ionic/core/components/ion-title.js";
import { defineCustomElement as defineIonTabs } from "@ionic/core/components/ion-tabs.js";
import { defineCustomElement as defineIonTabBar } from "@ionic/core/components/ion-tab-bar.js";
import { defineCustomElement as defineIonTabButton } from "@ionic/core/components/ion-tab-button.js";
import { defineCustomElement as defineIonTab } from "@ionic/core/components/ion-tab.js";

// navigation
import { defineCustomElement as defineIonBackButton } from "@ionic/core/components/ion-back-button.js";
import { defineCustomElement as defineIonButtons } from "@ionic/core/components/ion-buttons.js";

// components
import { defineCustomElement as defineIonCard } from "@ionic/core/components/ion-card.js";
import { defineCustomElement as defineIonCardHeader } from "@ionic/core/components/ion-card-header.js";
import { defineCustomElement as defineIonCardTitle } from "@ionic/core/components/ion-card-title.js";
import { defineCustomElement as defineIonCardContent } from "@ionic/core/components/ion-card-content.js";
import { defineCustomElement as defineIonItem } from "@ionic/core/components/ion-item.js";
import { defineCustomElement as defineIonLabel } from "@ionic/core/components/ion-label.js";
import { defineCustomElement as defineIonInput } from "@ionic/core/components/ion-input.js";
import { defineCustomElement as defineIonDateTime } from "@ionic/core/components/ion-datetime";
import { defineCustomElement as defineIonButton } from "@ionic/core/components/ion-button.js";
import { defineCustomElement as defineIonIcon } from "@ionic/core/components/ion-icon.js";
import { defineCustomElement as defineIonList } from "@ionic/core/components/ion-list.js";
import { defineCustomElement as defineIonBadge } from "@ionic/core/components/ion-badge.js";
import { defineCustomElement as defineIonProgressBar } from "@ionic/core/components/ion-progress-bar.js";
import { defineCustomElement as defineIonActionSheet } from "@ionic/core/components/ion-action-sheet";
import { defineCustomElement as defineIonChip } from "@ionic/core/components/ion-chip.js";
import { defineCustomElement as defineIonSearchbar } from "@ionic/core/components/ion-searchbar.js";
import { defineCustomElement as defineIonModal } from "@ionic/core/components/ion-modal.js";
import { defineCustomElement as defineIonFab } from "@ionic/core/components/ion-fab.js";
import { defineCustomElement as defineIonFabButton } from "@ionic/core/components/ion-fab-button.js";
import { defineCustomElement as defineIonAvatar } from "@ionic/core/components/ion-avatar";
import { defineCustomElement as defineIonSelect } from "@ionic/core/components/ion-select";
import { defineCustomElement as defineIonAlert } from "@ionic/core/components/ion-alert";
import { defineCustomElement as defineIonSegment } from "@ionic/core/components/ion-segment";
import { defineCustomElement as defineIonSegmentView } from "@ionic/core/components/ion-segment-view";
import { defineCustomElement as defineIonSegmentButton } from "@ionic/core/components/ion-segment-button";
import { defineCustomElement as defineIonSegmentContent } from "@ionic/core/components/ion-segment-content";
import { defineCustomElement as defineIonTextarea } from "@ionic/core/components/ion-textarea";

import "@ionic/core/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/core/css/normalize.css";
import "@ionic/core/css/structure.css";
import "@ionic/core/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/core/css/padding.css";
import "@ionic/core/css/float-elements.css";
import "@ionic/core/css/text-alignment.css";
import "@ionic/core/css/text-transformation.css";
import "@ionic/core/css/flex-utils.css";
import "@ionic/core/css/display.css";

/**
 * Ionic Dark Palette
 * -----------------------------------------------------
 * For more information, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

// import '@ionic/core/css/palettes/dark.always.css';
// import '@ionic/core/css/palettes/dark.class.css';
import "@ionic/core/css/palettes/dark.system.css";

/* Theme variables */
// import "./theme/variables.css";

export function setupIonic() {
  initialize();

  defineIonActionSheet();
  defineIonApp();
  defineIonContent();
  defineIonHeader();
  defineIonFooter();
  defineIonToolbar();
  defineIonTitle();
  defineIonTabs();
  defineIonTabBar();
  defineIonTabButton();
  defineIonTab();
  defineIonBackButton();
  defineIonButtons();
  defineIonCard();
  defineIonCardHeader();
  defineIonCardTitle();
  defineIonCardContent();
  defineIonItem();
  defineIonLabel();
  defineIonInput();
  defineIonButton();
  defineIonIcon();
  defineIonList();
  defineIonBadge();
  defineIonProgressBar();
  defineIonChip();
  defineIonSearchbar();
  defineIonModal();
  defineIonFab();
  defineIonFabButton();
  defineIonDateTime();
  defineIonAvatar();
  defineIonSelect();
  defineIonAlert();
  defineIonSegment();
  defineIonSegmentView();
  defineIonSegmentButton();
  defineIonSegmentContent();
  defineIonTextarea();
}
