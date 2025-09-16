export interface StorageRepository {
    upload(
        bucketName: string,
        filePath: string,
        file: File
    ): Promise<string>;
}