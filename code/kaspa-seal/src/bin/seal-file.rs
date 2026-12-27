//! Write one 81-byte seal to stdout.
//!
//! Arguments: `<branch> <kind>`. The file bytes are stdin.
//! Stdout is the raw seal. This program does not open a socket.

use std::io::{self, Read, Write};
use std::process::ExitCode;

use kaspa_seal::{seal_file, Branch, Kind};

fn branch(name: &str) -> Option<Branch> {
    Some(match name {
        "launch" => Branch::Launch,
        "starlink" => Branch::Starlink,
        "starshield" => Branch::Starshield,
        "starmind" => Branch::Starmind,
        "starbase" => Branch::Starbase,
        "terafab" => Branch::Terafab,
        "xai" => Branch::Xai,
        "x" => Branch::X,
        "vehicles" => Branch::Vehicles,
        "energy" => Branch::Energy,
        "optimus" => Branch::Optimus,
        "charging" => Branch::Charging,
        "supply" => Branch::Supply,
        "compute" => Branch::Compute,
        "adjacent" => Branch::Adjacent,
        "keyence" => Branch::Keyence,
        "odoo" => Branch::Odoo,
        _ => return None,
    })
}

fn kind(name: &str) -> Option<Kind> {
    Some(match name {
        "public-file" => Kind::PublicFile,
        "receipt" => Kind::Receipt,
        "weight-or-image" => Kind::WeightOrImage,
        "inspection" => Kind::Inspection,
        "eval" => Kind::Eval,
        "passport-extract" => Kind::PassportExtract,
        "unclassified-delivery" => Kind::UnclassifiedDelivery,
        "public-status" => Kind::PublicStatus,
        _ => return None,
    })
}

fn main() -> ExitCode {
    let mut args = std::env::args().skip(1);
    let Some(branch_name) = args.next() else {
        eprintln!("usage: seal-file <branch> <kind> < stdin");
        return ExitCode::from(2);
    };
    let Some(kind_name) = args.next() else {
        eprintln!("usage: seal-file <branch> <kind> < stdin");
        return ExitCode::from(2);
    };
    let Some(branch) = branch(&branch_name) else {
        eprintln!("unknown branch");
        return ExitCode::from(2);
    };
    let Some(kind) = kind(&kind_name) else {
        eprintln!("unknown kind");
        return ExitCode::from(2);
    };
    let mut file = Vec::new();
    if io::stdin().read_to_end(&mut file).is_err() {
        eprintln!("stdin");
        return ExitCode::from(1);
    }
    let seal = seal_file(branch, kind, &file);
    if io::stdout().write_all(&seal).is_err() {
        return ExitCode::from(1);
    }
    ExitCode::SUCCESS
}
