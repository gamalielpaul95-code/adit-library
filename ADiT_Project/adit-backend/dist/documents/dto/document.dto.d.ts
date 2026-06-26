export declare class CreateDocumentDto {
    title: string;
    author?: string;
    language?: string;
    publisher?: string;
    year?: number;
    categoryId?: number;
    description?: string;
    tags?: string;
    pages?: number;
}
export declare class UpdateDocumentDto extends CreateDocumentDto {
}
export declare class QueryDocumentsDto {
    q?: string;
    category?: string;
    language?: string;
    author?: string;
    page?: string;
    limit?: string;
}
