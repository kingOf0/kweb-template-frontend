import {useService} from "@/hooks/api/service/useService.ts";
import * as React from "react";
import {useEffect, useRef, useState} from "react";
import {Button} from "@/components/ui/button";
import {Card} from "@/components/ui/card";
import {cn} from "@/lib/utils";
import {Image as ImageIcon, Loader2, Upload, X} from "lucide-react";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog.tsx";
import type {ServedFile} from "@/hooks/api/types.ts";

;

export interface ImageUploaderProps {
    initialValues?: number[];
    multiple?: boolean;
    onSave?: (files: number[]) => void;
}

export function ImageUploaderDialog({
                                        initialValues,
                                        multiple = true,
                                        onSave,
                                    }: ImageUploaderProps) {
    const {file: fileService} = useService();
    const inputRef = useRef<HTMLInputElement>(null);

    type RemovableFile = {
        file: File;
        removed: boolean;
        id?: number; // Optional ID for already uploaded files
    };

    const [files, setFiles] = useState<RemovableFile[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Load initial images when initialValues change
    useEffect(() => {
        if (initialValues && initialValues.length > 0) {
            setLoading(true);
            // Load initial images if any
            console.log("Loading initial images:", initialValues);

            Promise.all(
                initialValues.map(async (imageId) => {
                    const response = await fileService.downloadImage(imageId);
                    if (response.status === 200) {
                        const blob = response.data;
                        // Create a File object from the Blob

                        //todo: implement proper file naming and type handling
                        const fileName = `image_${imageId}`;
                        return {
                            file: new File([blob], fileName, {type: blob.type}),
                            id: imageId,
                        };
                    } else {
                        console.error("Failed to load image with ID:", imageId);
                        return {
                            file: null,
                            id: imageId,
                        }
                    }
                })
            ).then(loadedFiles => {
                const newFiles = loadedFiles
                    .filter((item) => item.file !== null) // Filter out failed loads
                    .map((item) => ({
                        ...item,
                        removed: false
                    }));
                setFiles(newFiles);
                setLoading(false);
            }).catch(error => {
                console.error("Error loading initial images:", error);
                setLoading(false);
                setError("Failed to load initial images.");
            });
        }
    }, [initialValues]);

    function uploadNewImages(newFiles: FileList) {
        const newRemovableFiles: RemovableFile[] = Array.from(newFiles).map(file => ({
            file,
            removed: false,
            id: undefined, // New files don't have an ID yet
        }));
        setFiles(multiple ? [...files, ...newRemovableFiles] : newRemovableFiles);
    }

    function handleDragOver(event: React.DragEvent) {
        event.preventDefault();
        setIsDragging(true);
    }

    function handleDragLeave(event: React.DragEvent) {
        event.preventDefault();
        setIsDragging(false);
    }

    function handleDrop(event: React.DragEvent) {
        event.preventDefault();
        setIsDragging(false);
        if (event.dataTransfer.files) {
            uploadNewImages(event.dataTransfer.files);
        }
    }

    function handleClick() {
        inputRef.current?.click();
    }

    async function handleSave() {
        const notRemovedFiles = files.filter((item) => !item.removed) // Exclude removed files
        const newFiles = notRemovedFiles.filter((item) => item.id === undefined) // New files only
        const oldFiles = notRemovedFiles.filter((item) => item.id !== undefined) // Existing files

        const uploadedFiles: ServedFile[] = [];
        if (newFiles.length > 0) {
            const formData = new FormData();
            newFiles.forEach((item) => {
                formData.append("files", item.file);
            });

            const uploaded = await fileService.uploadImage(formData);
            uploadedFiles.push(...uploaded.data)
        }


        onSave?.([
            ...oldFiles.map((item) => item.id!), // Existing file IDs
            ...uploadedFiles.map((item) => item.uploadedFile.id) // New uploaded file IDs
        ]);
    }

    return (<>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Resim Ekle</DialogTitle>
                <DialogDescription>
                    Ürün için resim ekleyin veya mevcut resimleri yönetin.
                </DialogDescription>
            </DialogHeader>
            <div className="w-full space-y-4">

                {/* Upload Area */}
                <div
                    className={cn(
                        "relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors cursor-pointer",
                        isDragging
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50 hover:bg-accent/50"
                    )}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={handleClick}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        multiple={multiple}
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            if (e.target.files) {
                                uploadNewImages(e.target.files);
                            }
                        }}
                    />
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="rounded-full bg-primary/10 p-3">
                            <Upload className="h-6 w-6 text-primary"/>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium">
                                {isDragging ? "Drop images here" : "Upload images"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Drag and drop or click to browse
                            </p>
                        </div>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin"/>
                        <span>Loading images...</span>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="text-sm text-destructive">
                        {error}
                    </div>
                )}

                {/* Image Grid */}
                {files.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                        {files.map((removableFile, index) => (
                            <Card
                                key={index}
                                className={cn(
                                    "group relative overflow-hidden p-0 transition-all",
                                    removableFile.removed && "opacity-50 ring-2 ring-destructive"
                                )}
                            >
                                <div className="aspect-square">
                                    <img
                                        src={URL.createObjectURL(removableFile.file)}
                                        alt={removableFile.file.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div
                                    className="absolute inset-0 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                                    <div className="flex h-full items-center justify-center">
                                        <Button
                                            size="icon-sm"
                                            variant={removableFile.removed ? "default" : "destructive"}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const updatedFile = {
                                                    ...removableFile,
                                                    removed: !removableFile.removed
                                                };
                                                setFiles(files.map((f, i) => (i === index ? updatedFile : f)));
                                            }}
                                        >
                                            {removableFile.removed ? (
                                                <ImageIcon className="h-4 w-4"/>
                                            ) : (
                                                <X className="h-4 w-4"/>
                                            )}
                                        </Button>
                                    </div>
                                </div>
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                                    <p className="truncate text-xs text-white">
                                        {removableFile.file.name}
                                    </p>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

            </div>
            <DialogFooter>
                <DialogClose asChild>
                    {/* Save Button */}
                    {files.length > 0 && (
                        <Button
                            onClick={handleSave}
                        >
                            Save {files.filter((f) => !f.removed).length} Image
                            {files.filter((f) => !f.removed).length !== 1 ? "s" : ""}
                        </Button>
                    )}
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    </>);
}