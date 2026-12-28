//! Single-threaded, synchronous WASM ABI. Only Rust owns the buffers.
#![cfg(target_arch = "wasm32")]

use budget_lab::{estimate_json, model::MAX_BYTES};
use std::cell::RefCell;

thread_local! {
    static INPUT: RefCell<Vec<u8>> = RefCell::new(vec![0; MAX_BYTES]);
    static OUTPUT: RefCell<Vec<u8>> = const { RefCell::new(Vec::new()) };
}

// SAFETY: The budget_* symbols are unique to this standalone cdylib.
// The caller fills at most MAX_BYTES before calling budget_estimate.
#[unsafe(no_mangle)]
pub extern "C" fn budget_input() -> *mut u8 {
    INPUT.with_borrow_mut(|bytes| bytes.as_mut_ptr())
}

#[unsafe(no_mangle)]
pub extern "C" fn budget_capacity() -> usize {
    MAX_BYTES
}

// Return zero for rejected input. Serialization failures must trap.
#[unsafe(no_mangle)]
pub extern "C" fn budget_estimate(len: usize, years: u32) -> usize {
    OUTPUT.with_borrow_mut(|out| {
        out.clear();
        if len > MAX_BYTES {
            return 0;
        }
        let result = INPUT.with_borrow(|bytes| estimate_json(&bytes[..len], years.into()));
        if let Ok(value) = result {
            serde_json::to_writer(&mut *out, &value).expect("serialize BudgetResult");
        }
        out.len()
    })
}

// Read only the returned length, before the next estimate.
#[unsafe(no_mangle)]
pub extern "C" fn budget_output() -> *const u8 {
    OUTPUT.with_borrow(|bytes| bytes.as_ptr())
}
