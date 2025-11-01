import {Directive, effect, EventEmitter, inject, input, Input, OnInit, Output, signal, untracked} from '@angular/core';
import {Router, ActivatedRoute, Params} from '@angular/router';
import {DialogMode} from "../enums/dialog";
import {PageEvent} from "@angular/material/paginator";
import {DEFAULT_PAGE_SIZE} from "../consts/entities";

export type RbSortOrder = 'asc' | 'desc' | '';

export interface RbSort {
  sortField: string;
  sortOrder: RbSortOrder;
}

export interface RbPageSortEvent {
  page: PageEvent;
  sort: RbSort;
}

export interface DialogQuery {
  mode: DialogMode;
  id?: string;
}

@Directive({
  selector: '[rbTableQueryReflector]',
})
export class TableQueryReflectorDirective implements OnInit {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  // _page?: PageEvent;
  // @Input() set page(value: PageEvent) {
  //   this._page = value;
  //   this.applyStateChangesToUrlQueryParams({
  //     pageIndex: value.pageIndex,
  //     pageSize: value.pageSize,
  //     sortField: this._sort?.sortField,
  //     sortOrder: this._sort?.sortOrder
  //   });
  // }
  //
  // _sort?: RbSort;
  // @Input() set sort(value: RbSort) {
  //   this._sort = value;
  //   this.applyStateChangesToUrlQueryParams({
  //     ...value,
  //     pageIndex: this._page?.pageIndex,
  //     pageSize: this._page?.pageSize
  //   })
  // }

  // defaultPageSize = input<number>(DEFAULT_PAGE_SIZE);
  page = input<PageEvent>({pageSize: DEFAULT_PAGE_SIZE, pageIndex: 0, length: 0});
  sort= input<RbSort>({sortField: 'id', sortOrder: 'desc'});

  _page = signal<PageEvent>({pageSize: DEFAULT_PAGE_SIZE, pageIndex: 0, length: 0});
  _sort = signal<RbSort>({sortField: 'id', sortOrder: 'desc'});

  @Output() activeQueryParams = new EventEmitter<RbPageSortEvent>();

  @Output() dialogQueryParams = new EventEmitter<DialogQuery>();

  constructor() {
    effect(() => {
      const sort = untracked(this.sort);
      const page = untracked(this.page);
      this._sort.set(sort);
      this._page.set(page);
      this.applyStateChangesToUrlQueryParams({
        pageIndex: page.pageIndex,
        pageSize: page.pageSize,
        sortField: sort.sortField,
        sortOrder: sort.sortOrder
      });
    });
  }

  ngOnInit(): void {
    this.checkActiveQuery();
  }

  private checkActiveQuery(): void {
    this.checkActiveSortQuery();
    this.checkActivePageQuery();
    if (this._page() && this._sort()) {
      this.activeQueryParams.emit({page: this._page(), sort: this._sort()});
    }
  }

  private checkActivePageQuery(): void {
    const {pageSize, pageIndex} = this.activatedRoute.snapshot.queryParams;
    this._page.set({pageIndex: +(pageIndex ?? 0), pageSize: +(pageSize ?? this.page().pageSize), length: 0});
  }

  private checkActiveSortQuery(): void {
    const {sortField, sortOrder} = this.activatedRoute.snapshot.queryParams;
    this._sort.set({
      sortField: sortField ?? this.sort().sortField,
      sortOrder: sortOrder ?? this.sort().sortOrder
    });
  }

  private applyStateChangesToUrlQueryParams(queryParams: Params): void {
    this.router.navigate([], {
      replaceUrl: true,
      queryParams: queryParams,
      queryParamsHandling: 'merge',
      fragment: this.activatedRoute.snapshot.fragment ?? undefined,
    }).then();
  }
}
