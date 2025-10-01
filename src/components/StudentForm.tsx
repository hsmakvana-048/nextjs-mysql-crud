import React, { useState } from 'react';

interface StudentFormProps {
    initialData?: {
        id?: number;
        name: string;
        age: number;
        course: string;
    };
    onSubmit: (data: { id?: number; name: string; age: number; course: string }) => void;
    isLoading?: boolean;
    submitButtonText?: string;
    cancelButtonText?: string;
    onCancel?: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({
    initialData,
    onSubmit,
    isLoading = false,
    submitButtonText = "Submit",
    cancelButtonText = "Cancel",
    onCancel
}) => {
    const [name, setName] = useState(initialData?.name || '');
    const [age, setAge] = useState(initialData?.age || 0);
    const [course, setCourse] = useState(initialData?.course || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ id: initialData?.id, name, age, course });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="name" className="form-label">Name</label>
                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                    placeholder="Enter student name"
                    required
                />
            </div>
            <div>
                <label htmlFor="age" className="form-label">Age</label>
                <input
                    id="age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="form-input"
                    placeholder="Enter student age"
                    min="1"
                    required
                />
            </div>
            <div>
                <label htmlFor="course" className="form-label">Course</label>
                <input
                    id="course"
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="form-input"
                    placeholder="Enter course name"
                    required
                />
            </div>
            <div className="flex justify-end space-x-3">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="btn btn-secondary"
                        disabled={isLoading}
                    >
                        {cancelButtonText}
                    </button>
                )}
                <button
                    type="submit"
                    className="btn btn-primary flex items-center"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </>
                    ) : (
                        submitButtonText
                    )}
                </button>
            </div>
        </form>
    );
};

export default StudentForm;