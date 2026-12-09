/**
 * Host half of the SideNote bundle.
 *
 * Everything user-visible lives in the browser module (`./client`). The host
 * half exists because a DSH bundle is installed as a package with a loader
 * patch; it deliberately registers no host services and reads no files.
 */
export function apply() {}
