import { ItemIndex, html, css } from "replaywebpage";
import { icon } from "../icons";
import { t, plural, tParts } from "../i18n";
import { property } from "lit/decorators.js";

import prettyBytes from "pretty-bytes";
import { type WrRecCollInfo } from "./coll-info";
import { type WrRecItem } from "../types";

import type { PropertyValues } from "lit";

//============================================================================
export class WrRecCollIndex extends ItemIndex {
  @property({ type: Object })
  deleteConfirm: WrRecItem | null = null;
  ipfsSharePending = 0;

  private _poll?: number | NodeJS.Timer;

  sortedItems: WrRecItem[] = [];

  @property({ type: Object })
  shareOpts: unknown;

  static get styles() {
    return [
      super.styles,
      css`
        .section.no-top-padding {
          width: calc(100% - 64px);
          max-width: 1180px;
          margin: 0 auto;
          padding: 12px 0 32px;
        }

        .panel-heading.index-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
        }

        .item-count {
          font-size: 12.5px;
          font-weight: 500;
          letter-spacing: 0;
          color: var(--pv-muted);
        }

        .empty-state {
          width: 100%;
          padding: 40px 20px 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          text-align: center;
          color: var(--pv-ink2);
          font-size: 14px;
        }

        .empty-state p {
          max-width: 420px;
          margin: 0;
        }

        .empty-tile {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          color: #fff;
          background: var(--pv-accent);
        }

        .sort-header .control.has-icons-left .icon {
          height: 34px;
          color: var(--pv-icon-muted);
        }

        .sort-header .select select,
        .sort-header .button {
          height: 34px;
          font-size: 13.5px;
        }

        .sort-header .select:not(.is-multiple) {
          height: 34px;
        }

        .ic {
          fill: none;
          stroke: currentColor;
          stroke-width: 1.6;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
      `,
    ];
  }

  renderHeader() {
    const count = this.items.length;
    return html`<h2 class="panel-heading panel-color index-head">
      <span>${this.headerName}</span>
      ${count ? html`<span class="item-count">${plural(count, { one: "index.count.one", other: "index.count.other", few: "index.count.few", many: "index.count.many" })}</span>` : ""}
    </h2>`;
  }

  get sortKeys() {
    return [
      { key: "title", name: t("index.sort.title") },

      { key: "ctime", name: this.dateName },

      { key: "mtime", name: t("index.sort.modified") },

      { key: "size", name: t("index.sort.size") },

      { key: "loadUrl", name: t("index.sort.source") },
    ];
  }

  firstUpdated() {
    this.loadItems();

    this._poll = setInterval(() => {
      if (!this.ipfsSharePending) {
        this.loadItems();
      }
    }, 10000);
  }

  updated(changedProperties: PropertyValues<this>) {
    super.updated(changedProperties);

    if (changedProperties.has("sortedItems") && this.sortedItems?.length) {
      this.dispatchEvent(
        new CustomEvent("colls-updated", {
          detail: { colls: this.sortedItems },
        }),
      );
    }
  }

  renderItemInfo(item: WrRecItem) {
    return html` <wr-rec-coll-info
      style="overflow: visible"
      data-coll="${item.id!}"
      .item=${item}
      .shareOpts=${this.shareOpts}
      @ipfs-share="${this.onIpfsShare}"
    >
    </wr-rec-coll-info>`;
  }

  render() {
    return html` ${super.render()} ${this.renderDeleteConfirm()} `;
  }

  renderDeleteConfirm() {
    if (!this.deleteConfirm) {
      return null;
    }

    return html` <wr-modal
      bgClass="has-background-grey-lighter"
      @modal-closed="${() => (this.deleteConfirm = null)}"
      title="${t("index.delete.title")}"
    >
      <p>
        ${tParts("index.delete.question", {
          title: html`<b>${this.deleteConfirm.title}</b>`,
          size: html`<b>${prettyBytes(Number(this.deleteConfirm.size))}</b>`,
        })}
      </p>
      <button @click="${this.doDelete}" class="button is-danger">${t("index.delete.delete")}</button>
      <button @click="${() => (this.deleteConfirm = null)}" class="button">
        ${t("index.delete.cancel")}
      </button>
    </wr-modal>`;
  }

  // @ts-expect-error - TS7006 - Parameter 'event' implicitly has an 'any' type.
  onIpfsShare(event) {
    if (event.detail.pending) {
      this.ipfsSharePending++;
    } else {
      this.ipfsSharePending--;
    }
  }

  // @ts-expect-error - TS7006 - Parameter 'event' implicitly has an 'any' type.
  onDeleteColl(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!this.sortedItems) {
      return;
    }

    const index = Number(event.currentTarget.getAttribute("data-coll-index"));

    this.deleteConfirm = this.sortedItems[index];
  }

  async doDelete() {
    if (!this.deleteConfirm) {
      return;
    }

    this._deleting[this.deleteConfirm.sourceUrl] = true;
    this.requestUpdate();

    const info = this.renderRoot.querySelector<WrRecCollInfo>(
      `wr-rec-coll-info[data-coll="${this.deleteConfirm.id}"]`,
    );

    if (info) {
      await info.doDelete();
    }

    this.deleteConfirm = null;
  }

  renderEmpty() {
    return html`<div class="empty-state">
      <span class="empty-tile" aria-hidden="true">${icon("folder", 22)}</span>
      <p>${t("index.empty")}</p>
    </div>`;
  }
}

customElements.define("wr-rec-coll-index", WrRecCollIndex);
