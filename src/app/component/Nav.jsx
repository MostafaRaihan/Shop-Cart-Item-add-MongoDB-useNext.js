"use client";

import Link from "next/link";
import React from "react";

const Nav = () => {
  return (
    <nav style={{ padding: "1rem", background: "#f8f8f8", color:"black" }}>
      <ul style={{ display: "flex", gap: "1rem", listStyle: "none" }}>
        <li>
          <Link href="/">Shop</Link>
        </li>
        <li>
          <Link href="/add-product">Add Product</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
