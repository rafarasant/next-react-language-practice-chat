import { logout } from "@/services/chatApi";

/**
 * Logout button component.
 *
 * - Calls Django's logout endpoint
 * - Ends the current user session
 */
export default function ProfileDropdown({ csrfToken }: any) {
    return (
        <button onClick={() => logout(csrfToken)}>
            Logout
        </button>
    );
};