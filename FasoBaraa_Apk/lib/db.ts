import Dexie, { type EntityTable } from 'dexie';

interface DocumentRecord {
    id: string | number;
    file: Blob | File;
}

interface ApplicationDocumentRecord {
    id: string; // Format: "jobId_documentType" (ex: "123_cv", "123_lettre")
    jobId: number;
    documentType: string; // "cv", "lettre", "autre"
    file: Blob | File;
    fileName: string;
    uploadedAt: Date;
}

const db = new Dexie('FasoBaraDB') as Dexie & {
    documents: EntityTable<DocumentRecord, 'id'>;
    applicationDocuments: EntityTable<ApplicationDocumentRecord, 'id'>;
};

// Schema definition
db.version(1).stores({
    documents: 'id' // Primary key is 'id'
});

// Version 2: Add applicationDocuments table
db.version(2).stores({
    documents: 'id',
    applicationDocuments: 'id, jobId, documentType' // Primary key 'id', indexes on jobId and documentType
});

export { db };
export type { ApplicationDocumentRecord, DocumentRecord };

