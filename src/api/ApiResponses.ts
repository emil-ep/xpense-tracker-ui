

interface UploadData {
    message : string;
    fileName: string;
}

interface BaseResponse {
    status: number;
}

export interface UploadResponse extends BaseResponse {
    data: UploadData;
}

export interface ExpensePreviewResponse extends BaseResponse {
    data: ExpenseItemType[];
}

export interface ExpenseSaveResponse extends BaseResponse {
    data: string;
}

export interface PaginatedExpenseResponse extends BaseResponse {
    data: PaginatedExpenses;
}

export interface MetricsV2Response extends BaseResponse {
    data: MetricsV2[];
}

export interface FetchTagsResponse extends BaseResponse {
    data: Tag[];
}

export interface FetchUserSettingsResponse extends BaseResponse {
    data : UserSettings[];
}

export interface FetchUserMailLabelsResponse extends BaseResponse {
    data: MailLabel[];
}

export interface MailLabel {
    id: string;
    name: string;
    type: string;
}

export interface TagCategoryResponse extends BaseResponse {
    data: TagCategory[];
}

export interface UserBankAccountResponse extends BaseResponse {
    data: BankAccount[]
}


export interface MutualFundSchemeDetailWrapperResponse extends BaseResponse {
    content: MutualFundSchemeDetail[];
    totalPages: number;
    totalElements: number;
    first: boolean;
    last: boolean;
    size: number;
}

export interface MutualFundSearchResponse extends BaseResponse {
    data: MutualFundSchemeDetailWrapperResponse;
}

export interface BankAccount{
    id?: string;
    name: string;
    type: string;
    accountNumber: string;
}

export interface MetricsV2 {
    timeframe : string;
    debit_aggregate?: number;
    credit_aggregate?: number;
    expense_aggregate?: number;
    total_expenses_entry?: number;
    total_untagged_expenses_entry?: number;
    highest_expense_recorded?: number;
    tags_aggregate?: Object;
}

interface PaginatedExpenses {
    totalPages : number;
    totalCount: number;
    currentCount: number;
    page: number;
    expenses : ExpenseItemType[];
}

export interface Tag {
    id: string;
    parentTag?: Tag;
    name: string;
    tagType: string;
    keywords: string[];
    category: TagCategory;
    editable: boolean;
    color?: string;
}

export interface UserSettings {
    id: string;
    type: string;
    payload: any;
}

export interface TagCategory {
    id: string;
    name: string;
    expense: boolean;
}

export interface ExpenseItemType {
    id?: string;
    transactionDate?: string;
    description?: string;
    bankReferenceNo?: string;
    debit?: number;
    credit?: number;
    closingBalance?: number;
    type?: string;
    amount?: number; //derived value from credit or debit based on type
    tags: Tag[];
    notes?: string;
    automatedExpense?: boolean;
}

export interface MutualFundSchemeDetail {
    code: string;
    category: string;
    fundHouse: string;
    name: string;
    payload?: MutualFundPayloadItem[];
    type: string;
}


interface MutualFundPayloadItem {
    nav: string;
    date: string;
}
