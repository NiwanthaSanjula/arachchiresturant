// types/address.ts
// Client-safe address type (plain object, no Mongoose internals)

export interface IAddressClient {
    _id: string;
    label: string;
    houseNo: string;
    street: string;
    city: string;
    phone: string;
    isDefault: boolean;
}