import { useContext } from "react";
import { FormContext, type ProjectFormContextType } from "../components/ProjectForm/contextAPI";


const useFormContext = (): ProjectFormContextType => {
    const ctx = useContext(FormContext);
    if (!ctx) {
        throw new Error('useFormContext must be used within a FormProvider');
    }
    return ctx;
};

export default useFormContext;