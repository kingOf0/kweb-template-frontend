// Centralized service layer type definitions derived from backend DTOs & controllers.
// NOTE: Some backend entity classes were not available in the repo snapshot; such types are approximated and marked with TODO.

// ===== Enums as string unions (no runtime emit) =====
export type ProductType = 'HOTEL' | 'TOUR'
export type ProductState = 'ACTIVE' | 'INACTIVE'
export const PRODUCT_STATE: ProductState[] = ['ACTIVE', 'INACTIVE']
export type OrderState = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELED'
export type PaymentState = 'PAYMENT_PENDING' | 'PAYMENT_FAILED' | 'PAYMENT_SUCCESS'
export type TrackerType = 'MNG' | 'YURTICI' | 'ARAS' | 'UPS' | 'SOR' | 'PTT' | 'FEDEX' | 'DHL'

// ===== Generic page wrapper (Spring Data Page) =====
export interface Page<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number; // current page index
    numberOfElements: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}

// ===== Shared simple primitives =====
export interface UploadedFile {

    id: number;

    path: string;
    title?: string;
    fileName: string;
    isProtected: boolean;
    contentType?: string;
    extension?: string;
    originalFileName?: string;

}

export interface ServedFile {
    url: string;
    uploadedFile: UploadedFile;
}

// ===== Product & related DTOs =====
export interface ProductDto {
    id: number;
    title: string;
    subtitle?: string;
    description?: string;
    route?: string;
    stockCode?: string;
    state?: ProductState;
    type?: ProductType;
    images?: UploadedFile[];
    category?: ProductCategory;
    comments?: ProductComment[];
    informations?: ProductInformation[];
    price?: number;
    strikethroughPrice?: number;
}

export interface ProductResponseDTO {
    id: number;
    title: string;
    subtitle?: string;
    description?: string;
    quantity?: number;
    images: UploadedFile[];
    price?: number;
    state: ProductState;
    strikethroughPrice?: number;

    stockCode?: string;
    route?: string;
    categoryId?: number;
}

// Approximated, backend entity not visible
export interface ProductCategory {
    id: number;
    name: string;
    subTitle: string;
    description: string;
    route: string;
    navIndex: number;

}

export interface Category extends ProductCategory {
}

export interface ProductComment {
    id?: number;
    message?: string;
    rating?: number;

    [k: string]: any
}

export interface ProductInformation {
    id?: number;
    key?: string;
    value?: string;

    [k: string]: any
}

// Product entity (saveProduct returns Product) approximated
export interface ProductEntity extends ProductDto {
    deleted?: boolean
}

// ===== Coupon =====
export interface CouponDto {
    id?: number;
    code: string;
    discount: number;
    percentage?: boolean
}

// ===== User & Auth =====
export interface UserContactDTO {
    firstName?: string;
    lastName?: string;
    gender?: string;
    birthDate?: string;
    phoneNumber?: string
}

export interface UserDTO {
    email: string;
    id: number;
    contact?: UserContactDTO;
    authorities?: string[]
}

export interface UserEntity {
    id: number;
    email: string;
    contact?: UserContactDTO;
    authorities?: (string | Authority)[];
    lastLogin?: string;
    lastActivity?: string
}

export interface UserModifyDTO {
    id: number;
    newPassword?: string;
    authorities?: Authority[];
    contact?: UserContactDTO
}

export interface UserCreateDTO {
    email: string;
    password: string;
    authorities?: Authority[];
    contact?: UserContactDTO
}

export type Authority = string

export interface AuthRequestDTO {
    email: string;
    password: string
}

export interface AuthResponseDTO {
    email: string;
    token: string;
    authorities: string[]
}

// ===== Orders & Payment =====
export interface OrderResponseDTO {
    id: number;
    products: ProductResponseDTO[];
    deliveryAddress: AddressDTO;
    invoiceAddress: AddressDTO;
    coupon?: CouponDto | null;
    status: PaymentState; // deprecated
    paymentState: PaymentState;
    orderState: OrderState;
    trackerType?: TrackerType;
    trackId?: string;
    paymentId?: string;
    errorMessage?: string;
    createdAt: string;
    totalPrice: number;
    originalPrice: number;
    isPaid: boolean;
    testMode: boolean;
    user: UserDTO;
}

export interface GenericQueryResult<T> {
    page: Page<T>;
    meta: {
        page: number; // 1-based
        perPage: number;
        totalPages: number;
        totalElements: number;
        hasPrev: boolean;
        hasNext: boolean;
    };
}

export interface OrderEntity {
    id: number;
    orderState?: OrderState;
    paymentState?: PaymentState;
    trackerType?: TrackerType;
    trackerId?: string;

    [k: string]: any
}

// ===== Address =====
export interface AddressDTO {
    id?: number;
    addressTitle?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    country?: string;
    city?: string;
    district?: string;
    addressDetail?: string;
    invoiceType?: string;
    vkn?: string;
    taxOffice?: string;
    companyName?: string;
    eInvoice?: boolean;
}

// ===== Config/Text Info =====
export interface Config {
    id?: number;
    key?: string;
    value?: string;
    createdAt?: string;
    updatedAt?: string;

    [k: string]: any
}

// ===== Popular Product =====
export interface PopularProduct {
    id: number;
    title: string;
    subtitle: string;
    route: string;

    products: ProductResponseDTO[];
}

export interface PopularProductDTO {
    id?: number | string;
    title: string;
    subtitle: string;
    route: string;

    products: number[];
}

// ===== Top Banner Slider =====
export interface TopBannerSlider {
    id?: number | string;
    title: string;
    route: string;
}

// ===== Banner =====
export interface Banner {
    id?: number | string;
    image?: UploadedFile;
    route: string;
}

export interface BannerDTO {
    id?: number | string;
    image?: { id: number };  // UploadedFile reference with id
    route: string;
}

// ===== Contact / Contact Primary (not present in backend snapshot) =====
export interface Contact {
    id?: number;
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;

    [k: string]: any
}

export interface ContactPrimary extends Contact {
}

// ===== News (not visible) =====
export interface News {
    id?: number;
    title?: string;
    body?: string;
    createdAt?: string;
    updatedAt?: string;

    [k: string]: any
}

// ===== Homepage =====
export interface HomepageImage {
    id?: string | number;
    url?: string;

    [k: string]: any
}

// ===== Payment generic =====
export interface PaymentCreateRequest {
    [k: string]: any
}

export interface PaymentCreateResponse {
    id?: string;
    status?: string;

    [k: string]: any
}

// Utility Types
export type ID = string | number;
